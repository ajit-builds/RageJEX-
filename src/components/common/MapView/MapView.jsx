import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { 
  routesData, 
  congestionZones, 
  riskZones, 
  MUMBAI_CENTER 
} from '../../../utils/mumbaiMapData';

// Custom Marker for stops
const stopIcon = L.divIcon({
  html: `
    <div class="flex items-center justify-center rounded-full bg-neutral-900 border-2 border-white shadow-xs" style="width: 14px; height: 14px;">
      <div class="rounded-full bg-white" style="width: 4px; height: 4px;"></div>
    </div>
  `,
  className: 'custom-stop-marker',
  iconSize: [14, 14],
  iconAnchor: [7, 7]
});

// Create dynamic HTML/SVG marker for buses
const createBusIcon = (bus, isSelected) => {
  const color = bus.status === 'CRITICAL' ? '#EF4444' : bus.status === 'DELAYED' ? '#F59E0B' : '#22C55E';
  const size = isSelected ? 30 : 22;
  const borderClass = isSelected ? 'border-2 border-neutral-900 shadow-md scale-110' : 'border border-white shadow-xs';
  const fontSize = isSelected ? '10px' : '8px';
  const innerSize = isSelected ? size - 6 : size - 4;
  
  const html = `
    <div class="relative flex items-center justify-center rounded-full bg-white ${borderClass}" style="width: ${size}px; height: ${size}px; cursor: pointer;">
      <div class="rounded-full flex items-center justify-center text-white font-bold font-mono" style="background-color: ${color}; width: ${innerSize}px; height: ${innerSize}px; font-size: ${fontSize};">
        ${bus.busNumber}
      </div>
      ${isSelected ? `<div class="absolute -inset-1.5 rounded-full border-2 border-neutral-900 animate-ping opacity-50"></div>` : ''}
    </div>
  `;

  return L.divIcon({
    html,
    className: 'custom-bus-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2]
  });
};

const MapView = ({
  buses = [],
  selectedBusId = null,
  onSelectBus = null,
  selectedRouteId = null,
  height = 'h-[360px]',
  showRiskZones = true,
  showCongestionZones = true,
  interactive = true
}) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layersGroupRef = useRef(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Create Map instance centered around Mumbai
    const map = L.map(mapContainerRef.current, {
      center: MUMBAI_CENTER,
      zoom: 12,
      zoomControl: interactive,
      doubleClickZoom: interactive,
      scrollWheelZoom: interactive,
      boxZoom: interactive,
      keyboard: interactive,
      dragging: interactive
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    mapInstanceRef.current = map;
    layersGroupRef.current = L.featureGroup().addTo(map);

    // Zoom controls styling
    if (interactive) {
      map.zoomControl.setPosition('topleft');
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [interactive]);

  // Redraw overlays on data updates
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layersGroup = layersGroupRef.current;
    if (!map || !layersGroup) return;

    // Clear existing layers
    layersGroup.clearLayers();

    // 1. Draw Congestion Zones
    if (showCongestionZones) {
      congestionZones.forEach((zone) => {
        const fillColor = zone.severity === 'critical' ? '#EF4444' : '#F59E0B';
        const circle = L.circle(zone.coords, {
          radius: zone.radius,
          color: fillColor,
          weight: 1,
          fillColor,
          fillOpacity: 0.15,
          dashArray: '3, 3'
        });
        circle.bindTooltip(zone.name, { direction: 'top', className: 'text-xs font-bold' });
        layersGroup.addLayer(circle);
      });
    }

    // 2. Draw Bunching Risk Zones
    if (showRiskZones) {
      riskZones.forEach((zone) => {
        const fillColor = zone.severity === 'critical' ? '#EF4444' : '#F59E0B';
        const circle = L.circle(zone.coords, {
          radius: zone.radius,
          color: fillColor,
          weight: 1.5,
          fillColor,
          fillOpacity: 0.1,
          dashArray: '5, 5'
        });
        circle.bindTooltip(zone.name, { direction: 'top', className: 'text-xs font-bold text-red-600' });
        layersGroup.addLayer(circle);
      });
    }

    // 3. Draw Route Polylines and Stops
    Object.entries(routesData).forEach(([routeId, route]) => {
      const isRouteSelected = selectedRouteId === routeId;
      const isSelectedBusRoute = !selectedRouteId && selectedBusId && buses.find(b => b.id === selectedBusId)?.route === routeId;
      
      const isHighlighted = isRouteSelected || isSelectedBusRoute;
      
      // Draw polyline
      const polyline = L.polyline(route.path, {
        color: route.color,
        weight: isHighlighted ? 5 : 2.5,
        opacity: isHighlighted ? 0.9 : 0.45
      });
      layersGroup.addLayer(polyline);

      // Draw stops (only if highlighting route, or for general routes view)
      if (isHighlighted || !selectedRouteId) {
        route.stops.forEach((stop) => {
          const marker = L.marker(stop.coords, { icon: stopIcon });
          marker.bindTooltip(stop.name, { direction: 'bottom', className: 'text-[10px] font-semibold' });
          layersGroup.addLayer(marker);
        });
      }
    });

    // 4. Draw Bus Markers
    buses.forEach((bus) => {
      const isSelected = selectedBusId === bus.id;
      // Skip offline buses from map representation
      if (bus.status === 'OFFLINE') return;

      const marker = L.marker([bus.latitude, bus.longitude], {
        icon: createBusIcon(bus, isSelected)
      });

      // Bind detailed GIS Popups
      const popupHtml = `
        <div class="p-2 text-left font-sans select-none min-w-[150px]">
          <div class="flex items-center justify-between gap-2 border-b pb-1 mb-1.5">
            <span class="font-bold text-neutral-800">Bus #${bus.busNumber}</span>
            <span class="px-1.5 py-0.5 rounded text-[10px] font-bold text-white" style="background-color: ${
              bus.status === 'CRITICAL' ? '#EF4444' : bus.status === 'DELAYED' ? '#F59E0B' : '#22C55E'
            }">${bus.status}</span>
          </div>
          <div class="text-xs text-neutral-600 space-y-1">
            <div><strong>Route:</strong> ${bus.route}</div>
            <div><strong>Driver:</strong> ${bus.driver}</div>
            <div><strong>Speed:</strong> ${bus.speed}</div>
            <div><strong>Delay:</strong> <span class="font-bold font-mono">${bus.delay === 'On Time' ? 'On Time' : bus.delay}</span></div>
          </div>
        </div>
      `;
      marker.bindPopup(popupHtml);

      // On marker click, notify selection
      marker.on('click', () => {
        if (onSelectBus) {
          onSelectBus(bus);
        }
      });

      layersGroup.addLayer(marker);
    });

    // 5. Adjust Camera Viewport Bounds
    if (selectedBusId) {
      const activeBus = buses.find(b => b.id === selectedBusId);
      if (activeBus && activeBus.status !== 'OFFLINE') {
        map.panTo([activeBus.latitude, activeBus.longitude], { animate: true });
      }
    } else if (selectedRouteId && routesData[selectedRouteId]) {
      const bounds = L.latLngBounds(routesData[selectedRouteId].path);
      map.fitBounds(bounds, { padding: [40, 40], animate: true });
    } else if (buses.length > 0) {
      // Zoom out to fit all active markers
      const activeCoords = buses
        .filter(b => b.status !== 'OFFLINE')
        .map(b => L.latLng(b.latitude, b.longitude));
      if (activeCoords.length > 0) {
        const bounds = L.latLngBounds(activeCoords);
        map.fitBounds(bounds, { padding: [30, 30], maxZoom: 14, animate: true });
      }
    }
  }, [buses, selectedBusId, selectedRouteId, showRiskZones, showCongestionZones, onSelectBus]);

  return (
    <div className="relative w-full h-full">
      {/* Map DOM anchor */}
      <div 
        ref={mapContainerRef} 
        className={`w-full ${height} bg-neutral-100 z-10`} 
      />
    </div>
  );
};

export default MapView;
