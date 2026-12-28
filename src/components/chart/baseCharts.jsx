import React from 'react';

const link = (href, text) => <a href={href} target="_blank" rel="noreferrer">{text}</a>;
const osm = link('https://www.openstreetmap.org/copyright', '© OpenStreetMap');
const esri = 'https://server.arcgisonline.com/ArcGIS/rest/services';

// Previews are single tiles over the Straits of Mackinac, so each option shows what it really looks like.
export const BASE_CHARTS = {
  seamap: { label: 'Nautical', credit: <>{link('https://openwaters.io/charts/seamap/', '© Open Waters')}, {osm}</> },
  nautical: { label: 'Street', url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', credit: osm },
  satellite: { label: 'Satellite', url: `${esri}/World_Imagery/MapServer/tile/{z}/{y}/{x}`, credit: '© Esri, USGS, NOAA' },
  ocean: { label: 'Ocean floor', url: `${esri}/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}`, credit: '© Esri, GEBCO, NOAA' },
  topo: { label: 'Terrain', url: `${esri}/World_Topo_Map/MapServer/tile/{z}/{y}/{x}`, credit: '© Esri, National Geographic' },
};

export const previewOf = (key) => BASE_CHARTS[key].url?.replace('{z}', '6').replace('{x}', '16').replace('{y}', '22');
