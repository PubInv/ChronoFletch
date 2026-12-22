/*
chronofletch.js - Chronological arrow visualization
Copyright (C) 2026  Robert L. Read, Akash Shah, Hieu Ngo

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU Affero General Public License as
    published by the Free Software Foundation, either version 3 of the
    License, or (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU Affero General Public License for more details.

    You should have received a copy of the GNU Affero General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

// Create arrow image
function makeArrowImage() {
    const canvas = document.createElement("canvas");
    canvas.width = 24;
    canvas.height = 24;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#555555";
    ctx.beginPath();
    ctx.moveTo(4, 4);
    ctx.lineTo(20, 12);
    ctx.lineTo(4, 20);
    ctx.lineTo(8, 12);
    ctx.closePath();
    ctx.fill();

    return ctx.getImageData(0, 0, 24, 24);
}

// we will draw  chronological path(map arrow)
function drawChroniclePath(map, points) {

    const sortedPoints = [...points].sort(
        (a, b) => a.time_ms - b.time_ms
    );

    if (sortedPoints.length < 2) return;

    const data = {
        type: "Feature",
        geometry: {
            type: "LineString",
            coordinates: sortedPoints.map(p => [p.lng, p.lat])
        },
        properties: {}
    };

    if (map.getSource("chronicle-path")) {
        map.getSource("chronicle-path").setData(data);
        return;
    }

    map.addSource("chronicle-path", {
        type: "geojson",
        data: data
    });

    map.addLayer({
        id: "chronicle-path",
        type: "line",
        source: "chronicle-path",
        paint: {
            "line-color": "#555555",
            "line-width": 2,
            "line-dasharray": [2, 2]
        }
    });

    if (!map.hasImage("chronicle-arrow")) {
        map.addImage("chronicle-arrow", makeArrowImage());
    }

    map.addLayer({
        id: "chronicle-arrow",
        type: "symbol",
        source: "chronicle-path",
        layout: {
            "symbol-placement": "line",
            "symbol-spacing": 80,
            "icon-image": "chronicle-arrow",
            "icon-allow-overlap": true,
            "icon-ignore-placement": true
        }
    });
}
