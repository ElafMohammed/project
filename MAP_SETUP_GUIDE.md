# 🗺️ 3D Map Setup Guide

## Overview
Your Laravel project now has a fully functional 3D map system using **Mapbox GL JS**. This guide will show you exactly where each file is located and how to use them.

---

## 📁 File Structure

```
/vercel/sandbox/
├── resources/
│   ├── js/
│   │   ├── map3d.js           ← Core 3D map module (reusable functions)
│   │   └── map-demo.js        ← Demo page JavaScript
│   └── views/
│       ├── components/
│       │   └── map-3d.blade.php  ← Reusable Blade component
│       └── map-demo.blade.php    ← Demo page view
├── routes/
│   └── web.php                ← Route added: /map
└── vite.config.js             ← Updated to include map-demo.js
```

---

## 🚀 Quick Start

### Step 1: Get Your Mapbox Token (FREE)

1. Go to: **https://account.mapbox.com/access-tokens/**
2. Sign up for a free account (no credit card required)
3. Copy your **default public token**

### Step 2: Add Your Token

Open the file: **`resources/js/map3d.js`**

Find this line (around line 13):
```javascript
mapboxgl.accessToken = options.accessToken || 'YOUR_MAPBOX_ACCESS_TOKEN';
```

Replace `YOUR_MAPBOX_ACCESS_TOKEN` with your actual token:
```javascript
mapboxgl.accessToken = options.accessToken || 'pk.eyJ1IjoieW91cnVzZXJuYW1lIiwiYSI6ImNsZjN4eHh4eHh4eHgifQ.xxxxxxxxxxxxxxxxxx';
```

### Step 3: Start Your Development Server

```bash
composer run dev
```

This will start:
- Laravel server (http://localhost:8000)
- Vite dev server (for hot reload)
- Queue listener
- Logs

### Step 4: View Your 3D Map

Open your browser and go to:
```
http://localhost:8000/map
```

---

## 📍 How to Use the Files

### 1. **Core Map Module** (`resources/js/map3d.js`)

This is your main 3D map library with reusable functions:

**Available Functions:**

```javascript
import { initMap3D, addMarker, flyTo, toggle3DBuildings, changeMapStyle } from './map3d.js';

// Initialize a 3D map
const map = initMap3D('map-container-id', {
    center: [-74.006, 40.7128],  // [longitude, latitude]
    zoom: 15.5,
    pitch: 60,                    // Tilt angle (0-85)
    bearing: -17.6,               // Rotation
    terrainExaggeration: 1.5,     // Height multiplier
    onLoad: (map) => {
        console.log('Map loaded!');
    }
});

// Add a marker
addMarker(map, [-74.006, 40.7128], {
    color: '#FF0000',
    popup: '<h3>Hello!</h3><p>This is a marker</p>'
});

// Fly to a location with animation
flyTo(map, [2.3522, 48.8566], 16);  // Paris

// Toggle 3D buildings on/off
toggle3DBuildings(map, false);

// Change map style
changeMapStyle(map, 'satellite');  // Options: satellite, streets, outdoors, light, dark
```

---

### 2. **Blade Component** (`resources/views/components/map-3d.blade.php`)

This is a reusable component you can drop into any Blade view:

**Usage in any Blade file:**

```blade
<x-map-3d 
    id="my-map" 
    height="600px"
    center="[-74.006, 40.7128]"
    zoom="15.5"
    pitch="60"
    bearing="-17.6"
/>
```

**Props:**
- `id` - Unique ID for the map container (default: 'map')
- `height` - CSS height (default: '600px')
- `center` - Starting coordinates as JSON array (default: New York)
- `zoom` - Zoom level (default: 15.5)
- `pitch` - Tilt angle 0-85 (default: 60)
- `bearing` - Rotation angle (default: -17.6)

---

### 3. **Demo Page** (`resources/views/map-demo.blade.php`)

A complete example showing all features. View it at: **http://localhost:8000/map**

---

## 🎨 How to Add Maps to Your Own Pages

### Example 1: Simple Map in a Blade View

**Create:** `resources/views/my-page.blade.php`

```blade
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Map Page</title>
    @vite(['resources/css/app.css', 'resources/js/my-map.js'])
</head>
<body>
    <div class="container mx-auto p-8">
        <h1 class="text-3xl font-bold mb-4">My Custom Map</h1>
        
        <x-map-3d 
            id="custom-map" 
            height="500px"
            center="[2.3522, 48.8566]"
            zoom="14"
        />
    </div>
</body>
</html>
```

**Create:** `resources/js/my-map.js`

```javascript
import { initMap3D, addMarker } from './map3d.js';

document.addEventListener('DOMContentLoaded', () => {
    const map = initMap3D('custom-map', {
        center: [2.3522, 48.8566],  // Paris
        zoom: 14,
        pitch: 60,
        onLoad: (map) => {
            // Add markers when map loads
            addMarker(map, [2.3522, 48.8566], {
                color: '#FF0000',
                popup: '<h3>Eiffel Tower</h3>'
            });
        }
    });
});
```

**Add to:** `vite.config.js`

```javascript
input: [
    'resources/css/app.css', 
    'resources/js/app.js',
    'resources/js/map-demo.js',
    'resources/js/my-map.js'  // Add this line
],
```

**Add route:** `routes/web.php`

```php
Route::get('/my-map', function () {
    return view('my-page');
});
```

---

### Example 2: Multiple Locations with Markers

```javascript
import { initMap3D, addMarker } from './map3d.js';

const locations = [
    { coords: [-74.006, 40.7128], name: 'New York', color: '#FF0000' },
    { coords: [2.3522, 48.8566], name: 'Paris', color: '#00FF00' },
    { coords: [139.6917, 35.6895], name: 'Tokyo', color: '#0000FF' }
];

document.addEventListener('DOMContentLoaded', () => {
    const map = initMap3D('map', {
        center: [-74.006, 40.7128],
        zoom: 2,
        onLoad: (map) => {
            locations.forEach(loc => {
                addMarker(map, loc.coords, {
                    color: loc.color,
                    popup: `<h3>${loc.name}</h3>`
                });
            });
        }
    });
});
```

---

### Example 3: Dynamic Data from Laravel Backend

**Controller:**

```php
// app/Http/Controllers/MapController.php
public function index()
{
    $locations = [
        ['lat' => 40.7128, 'lng' => -74.006, 'name' => 'New York'],
        ['lat' => 48.8566, 'lng' => 2.3522, 'name' => 'Paris'],
    ];
    
    return view('map-page', ['locations' => $locations]);
}
```

**Blade View:**

```blade
<x-map-3d id="data-map" height="600px" />

<script>
    window.mapLocations = @json($locations);
</script>

@vite(['resources/css/app.css', 'resources/js/data-map.js'])
```

**JavaScript:**

```javascript
import { initMap3D, addMarker } from './map3d.js';

document.addEventListener('DOMContentLoaded', () => {
    const map = initMap3D('data-map', {
        center: [-74.006, 40.7128],
        zoom: 3,
        onLoad: (map) => {
            window.mapLocations.forEach(loc => {
                addMarker(map, [loc.lng, loc.lat], {
                    popup: `<h3>${loc.name}</h3>`
                });
            });
        }
    });
});
```

---

## 🎮 Map Controls

### Mouse Controls:
- **Left Click + Drag:** Pan the map
- **Right Click + Drag:** Rotate and tilt
- **Scroll Wheel:** Zoom in/out
- **Ctrl + Drag:** Rotate the map

### Touch Controls:
- **One Finger:** Pan the map
- **Two Fingers:** Zoom and rotate
- **Two Fingers (vertical):** Tilt/pitch

---

## 🎨 Available Map Styles

```javascript
changeMapStyle(map, 'satellite');  // Satellite imagery
changeMapStyle(map, 'streets');    // Street map
changeMapStyle(map, 'outdoors');   // Outdoor/hiking
changeMapStyle(map, 'light');      // Light theme
changeMapStyle(map, 'dark');       // Dark theme
```

---

## 🌍 Popular Coordinates

```javascript
const cities = {
    newYork: [-74.006, 40.7128],
    paris: [2.3522, 48.8566],
    tokyo: [139.6917, 35.6895],
    london: [-0.1276, 51.5074],
    dubai: [55.2708, 25.2048],
    sydney: [151.2093, -33.8688],
    sanFrancisco: [-122.4194, 37.7749],
    hongKong: [114.1694, 22.3193]
};
```

---

## 🔧 Customization Options

### Terrain Exaggeration
```javascript
initMap3D('map', {
    terrainExaggeration: 2.0  // Make mountains more dramatic (default: 1.5)
});
```

### Custom Pitch and Bearing
```javascript
initMap3D('map', {
    pitch: 75,      // More tilted (0-85)
    bearing: 45     // Rotated 45 degrees
});
```

### Disable Controls
```javascript
// Edit map3d.js to remove controls you don't want
// Comment out these lines:
// map.addControl(new mapboxgl.NavigationControl());
// map.addControl(new mapboxgl.FullscreenControl());
```

---

## 📦 What Was Installed

- **mapbox-gl** (v3.x) - The 3D mapping library
- Includes CSS for map controls and styling

---

## 🐛 Troubleshooting

### Map not showing?
1. Check if you added your Mapbox token in `resources/js/map3d.js`
2. Check browser console for errors (F12)
3. Make sure Vite is running: `npm run dev`

### "401 Unauthorized" error?
- Your Mapbox token is invalid or missing

### Map is blank/white?
- Token might be restricted. Use a public token with no URL restrictions

### Build errors?
```bash
npm install
npm run build
```

---

## 📚 Additional Resources

- **Mapbox GL JS Docs:** https://docs.mapbox.com/mapbox-gl-js/
- **Examples:** https://docs.mapbox.com/mapbox-gl-js/example/
- **Styling:** https://docs.mapbox.com/mapbox-gl-js/style-spec/

---

## ✅ Summary

**Files you need to know:**
1. **`resources/js/map3d.js`** - Add your token here, use functions from here
2. **`resources/views/components/map-3d.blade.php`** - Drop this component anywhere
3. **`resources/views/map-demo.blade.php`** - See it in action at `/map`

**To add a map to any page:**
1. Use `<x-map-3d />` component in your Blade view
2. Create a JS file that imports from `map3d.js`
3. Add the JS file to `vite.config.js`
4. Initialize the map with `initMap3D()`

That's it! You now have a professional 3D mapping system in your Laravel app! 🎉
