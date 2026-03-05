"use client";

import { useEffect, useRef } from "react";
import * as Cesium from "cesium";
import * as satellite from "satellite.js";
import "cesium/Source/Widgets/widgets.css";

const CESIUM_TOKEN = process.env.NEXT_PUBLIC_CESIUM_TOKEN;
const TLE_URL = process.env.NEXT_PUBLIC_SATELLITE_TLE_URL || "";

export default function SpyMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Cesium.Viewer | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Direct Cesium to your local public folder
    (window as any).CESIUM_BASE_URL = '/cesium/';
    Cesium.Ion.defaultAccessToken = CESIUM_TOKEN || "";

    const initMap = async () => {
      // 1. Optimized Viewer for Laptops
      const viewer = new Cesium.Viewer(containerRef.current!, {
        terrainProvider: await Cesium.CesiumTerrainProvider.fromIonAssetId(1),
        animation: false,      // Hides the clock dial
        timeline: false,       // Hides the timeline bar
        baseLayerPicker: false,
        geocoder: false,
        navigationHelpButton: false,
        sceneModePicker: false,
        homeButton: false,
        infoBox: false,
        selectionIndicator: false,
        creditContainer: document.createElement("div"), // Hides Cesium logo
        
        // Performance Settings
        requestRenderMode: true,
        scene3DOnly: true,
        shadows: false,
        skyBox: false,
      });

      viewer.targetFrameRate = 30;
      viewerRef.current = viewer;

      // 2. Load FREE 3D Buildings (Bypasses Google Billing)
      try {
        const osmBuildings = await Cesium.createOsmBuildingsAsync();
        viewer.scene.primitives.add(osmBuildings);
        
        // Set a dark "Spy" base color for the globe
        viewer.scene.globe.baseColor = Cesium.Color.fromCssColorString('#000805');
      } catch (err) {
        console.error("OSM Load Error:", err);
      }

      // 3. Satellite Propagation (Limited to 100 for speed)
      try {
        const response = await fetch(TLE_URL);
        const tleData = await response.text();
        const lines = tleData.split('\n');

        for (let i = 0; i < Math.min(lines.length, 300); i += 3) {
          const name = lines[i]?.trim();
          const tle1 = lines[i + 1];
          const tle2 = lines[i + 2];
          if (!name || !tle1 || !tle2) continue;

          const satrec = satellite.twoline2satrec(tle1, tle2);

          viewer.entities.add({
            name: name,
            position: new Cesium.CallbackPositionProperty((time, result) => {
              if (!Cesium.defined(time)) return undefined;
              const date = Cesium.JulianDate.toDate(time);
              const posVel = satellite.propagate(satrec, date);
              if (posVel && posVel.position) {
                const pos = posVel.position as satellite.EciVec3<number>;
                const gmst = satellite.gstime(date);
                const geodetic = satellite.eciToGeodetic(pos, gmst);
                return Cesium.Cartesian3.fromRadians(
                  geodetic.longitude, 
                  geodetic.latitude, 
                  geodetic.height * 1000,
                  undefined, 
                  result as Cesium.Cartesian3
                );
              }
              return undefined;
            }, false),
            point: { pixelSize: 4, color: Cesium.Color.LIME },
          });
        }
      } catch (err) {
        console.error("Satellite Tracking Error:", err);
      }

      // 4. Corrected Modern Shader (GLSL 300 ES)
      setTimeout(() => {
        const nightVision = new Cesium.PostProcessStage({
          fragmentShader: `#version 300 es
            precision highp float;
            uniform sampler2D colorTexture;
            in vec2 v_textureCoordinates;
            out vec4 fragColor;
            void main() {
              vec4 color = texture(colorTexture, v_textureCoordinates);
              float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
              fragColor = vec4(0.0, gray * 1.5, 0.1, 1.0);
            }
          `
        });
        viewer.scene.postProcessStages.add(nightVision);
      }, 1500);
    };

    initMap();
    return () => viewerRef.current?.destroy();
  }, []);

  return <div ref={containerRef} className="w-full h-full bg-black" />;
}