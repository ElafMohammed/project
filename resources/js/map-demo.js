import { initMap3D, flyTo, toggle3DBuildings, changeMapStyle, addMarker } from './map3d.js';

// Global map instance
let map;
let buildingsVisible = true;

// Famous locations
const locations = {
    newyork: {
        coords: [-74.006, 40.7128],
        name: 'New York City',
        zoom: 16
    },
    paris: {
        coords: [2.3522, 48.8566],
        name: 'Paris',
        zoom: 16
    },
    tokyo: {
        coords: [139.6917, 35.6895],
        name: 'Tokyo',
        zoom: 16
    },
    dubai: {
        coords: [55.2708, 25.2048],
        name: 'Dubai',
        zoom: 16
    },
    london: {
        coords: [-0.1276, 51.5074],
        name: 'London',
        zoom: 16
    },
    sydney: {
        coords: [151.2093, -33.8688],
        name: 'Sydney',
        zoom: 16
    }
};

// Initialize map when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const mapContainer = document.getElementById('main-map');
    
    if (!mapContainer) {
        console.error('Map container not found!');
        return;
    }

    // Get configuration from data attributes
    const center = JSON.parse(mapContainer.dataset.center || '[-74.006, 40.7128]');
    const zoom = parseFloat(mapContainer.dataset.zoom || '15.5');
    const pitch = parseFloat(mapContainer.dataset.pitch || '60');
    const bearing = parseFloat(mapContainer.dataset.bearing || '-17.6');

    // Initialize the 3D map
    map = initMap3D('main-map', {
        center: center,
        zoom: zoom,
        pitch: pitch,
        bearing: bearing,
        terrainExaggeration: 1.5,
        onLoad: (loadedMap) => {
            console.log('Map loaded successfully!');
            
            // Add a marker at the initial location
            addMarker(loadedMap, center, {
                color: '#FF0000',
                popup: '<h3 class="font-bold">Welcome!</h3><p>This is your starting location</p>'
            });
        }
    });
});

// Fly to a specific location
window.flyToLocation = (locationKey) => {
    if (!map) {
        console.error('Map not initialized');
        return;
    }

    const location = locations[locationKey];
    if (!location) {
        console.error('Location not found:', locationKey);
        return;
    }

    flyTo(map, location.coords, location.zoom);
    
    // Add a marker after flying
    setTimeout(() => {
        addMarker(map, location.coords, {
            color: '#3B82F6',
            popup: `<h3 class="font-bold">${location.name}</h3><p>Explore this amazing city!</p>`
        });
    }, 3000);
};

// Toggle 3D buildings
window.toggleBuildings = () => {
    if (!map) {
        console.error('Map not initialized');
        return;
    }

    buildingsVisible = !buildingsVisible;
    toggle3DBuildings(map, buildingsVisible);
    
    const button = document.getElementById('buildingsToggle');
    if (button) {
        button.textContent = buildingsVisible ? '🏢 Hide 3D Buildings' : '🏢 Show 3D Buildings';
    }
};

// Change map style
window.changeStyle = (style) => {
    if (!map) {
        console.error('Map not initialized');
        return;
    }

    changeMapStyle(map, style);
};
