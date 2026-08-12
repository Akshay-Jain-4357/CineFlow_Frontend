"use client"

import React, { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import toast from "react-hot-toast";
import { getHlsConfig } from "@/service/hlsService";

function VideoPlayer({ src }) {
  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const [qualities, setQualities] = useState([]);
  const [currentQuality, setCurrentQuality] = useState(-1);
  const [showQualityMenu, setShowQualityMenu] = useState(false);

  useEffect(() => {
    if (!src || !videoRef.current) return;

    const video = videoRef.current;

    if (Hls.isSupported()) {
      const hls = new Hls(getHlsConfig());

      hls.loadSource(src);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, (event, data) => {
        video.play().catch(e => console.error("Playback failed", e));

        // Extract available quality levels
        const levels = hls.levels.map((level, index) => ({
          index,
          height: level.height,
          width: level.width,
          bitrate: level.bitrate,
          label: `${level.height}p`,
        }));
        setQualities(levels);
        setCurrentQuality(-1);
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              console.error("HLS network error, attempting recovery...");
              hls.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              console.error("HLS media error, attempting recovery...");
              hls.recoverMediaError();
              break;
            default:
              console.error("Unrecoverable HLS error");
              hls.destroy();
              toast.error("Video playback error");
              break;
          }
        }
      });

      hlsRef.current = hls;
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Safari: native HLS support
      video.src = src;
      video.addEventListener("canplay", () => {
        video.play();
      });
    } else {
      toast.error("Video format not supported by your browser");
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      setQualities([]);
    };
  }, [src]);

  const handleQualityChange = (levelIndex) => {
    if (hlsRef.current) {
      hlsRef.current.currentLevel = levelIndex;
      setCurrentQuality(levelIndex);
      setShowQualityMenu(false);
    }
  };

  const getQualityLabel = () => {
    if (currentQuality === -1) return "Auto";
    const q = qualities.find(q => q.index === currentQuality);
    return q ? q.label : "Auto";
  };

  return (
    <div className="relative group" onClick={(e) => {
      // Close quality menu when clicking outside
      if (showQualityMenu && !e.target.closest('[data-quality-menu]')) {
        setShowQualityMenu(false);
      }
    }}>
      <video
        ref={videoRef}
        controls
        autoPlay
        muted
        playsInline
        style={{
          width: "100%",
          height: "500px",
          background: "#000",
          borderRadius: "8px",
        }}
      />

      {/* Quality Selector */}
      {qualities.length > 1 && (
        <div className="absolute bottom-16 right-4 z-20" data-quality-menu>
          {showQualityMenu && (
            <div className="mb-2 bg-black/90 backdrop-blur-md rounded-lg overflow-hidden shadow-2xl border border-white/10 min-w-[140px]">
              <button
                onClick={() => handleQualityChange(-1)}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between ${
                  currentQuality === -1
                    ? "bg-white/20 text-white font-semibold"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                Auto
                {currentQuality === -1 && (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
              {qualities
                .sort((a, b) => b.height - a.height)
                .map((q) => (
                  <button
                    key={q.index}
                    onClick={() => handleQualityChange(q.index)}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between ${
                      currentQuality === q.index
                        ? "bg-white/20 text-white font-semibold"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {q.label}
                    {currentQuality === q.index && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                ))}
            </div>
          )}

          <button
            onClick={() => setShowQualityMenu(!showQualityMenu)}
            className="bg-black/70 hover:bg-black/90 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all border border-white/10"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {getQualityLabel()}
          </button>
        </div>
      )}
    </div>
  );
}

export default VideoPlayer;