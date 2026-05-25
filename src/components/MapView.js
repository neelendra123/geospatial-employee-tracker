import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const MapController = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 11, { animate: true, duration: 1.5 });
    }
  }, [center, map]);
  return null;
};

const MapView = ({ employees, selectedEmployee }) => {
  const defaultCenter = [20.5937, 78.9629];

  return (
    <div className="map-container">
      <MapContainer center={defaultCenter} zoom={5} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {selectedEmployee && <MapController center={selectedEmployee.location} />}

        {employees.map((emp) => (
          <React.Fragment key={emp.id}>
            {/* Draw Working Zone if employee is selected OR if they are active */}
            {(selectedEmployee?.id === emp.id || emp.status === 'Active') && (
              <Circle 
                center={emp.location} 
                radius={emp.zone} 
                pathOptions={{ 
                  color: emp.status === 'Active' ? '#22c55e' : '#3b82f6', 
                  fillColor: emp.status === 'Active' ? '#22c55e' : '#3b82f6', 
                  fillOpacity: 0.2 
                }} 
              />
            )}

            {/* Draw Route Line if employee is in transit */}
            {emp.route && (
              <Polyline 
                positions={emp.route} 
                pathOptions={{ color: '#f59e0b', weight: 4, dashArray: '5, 10' }} 
              />
            )}

            <Marker position={emp.location}>
              <Popup>
                <div className="popup-content">
                  <img src={emp.avatar} alt={emp.name} style={{ width: '40px', borderRadius: '50%' }} />
                  <h4>{emp.name}</h4>
                  <p><strong>Role:</strong> {emp.role}</p>
                  <p><strong>Status:</strong> {emp.status}</p>
                  <p><em>Last updated: {emp.lastUpdated}</em></p>
                </div>
              </Popup>
            </Marker>
          </React.Fragment>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapView;