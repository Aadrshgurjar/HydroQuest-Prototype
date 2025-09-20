 // Initialize charts
        document.addEventListener('DOMContentLoaded', function() {
            // Water Level Chart
            const waterLevelCtx = document.getElementById('waterLevelChart').getContext('2d');
            const waterLevelChart = new Chart(waterLevelCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                    datasets: [{
                        label: 'Water Level (m)',
                        data: [45.2, 44.8, 43.5, 41.2, 39.8, 38.5, 40.2, 42.5, 43.8, 44.5, 44.2, 42.6],
                        borderColor: '#2563eb',
                        backgroundColor: 'rgba(37, 99, 235, 0.1)',
                        tension: 0.4,
                        fill: true,
                        pointBackgroundColor: '#2563eb',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: '#2563eb',
                        pointRadius: 4,
                        pointHoverRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: '#1f2937',
                            titleFont: { size: 14 },
                            bodyFont: { size: 14 },
                            padding: 12,
                            boxPadding: 6
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: false,
                            title: {
                                display: true,
                                text: 'Meters Below Surface',
                                font: { weight: 'bold' }
                            },
                            grid: {
                                color: 'rgba(0, 0, 0, 0.05)'
                            }
                        },
                        x: {
                            grid: {
                                display: false
                            }
                        }
                    }
                }
            });
            
            // Recharge Chart
            const rechargeCtx = document.getElementById('rechargeChart').getContext('2d');
            const rechargeChart = new Chart(rechargeCtx, {
                type: 'bar',
                data: {
                    labels: ['Punjab', 'Rajasthan', 'UP', 'MP', 'Maharashtra', 'Karnataka', 'Tamil Nadu'],
                    datasets: [{
                        label: 'Recharge Rate (%)',
                        data: [75, 42, 68, 72, 58, 63, 79],
                        backgroundColor: [
                            'rgba(16, 185, 129, 0.8)',
                            'rgba(239, 68, 68, 0.8)',
                            'rgba(37, 99, 235, 0.8)',
                            'rgba(37, 99, 235, 0.8)',
                            'rgba(245, 158, 11, 0.8)',
                            'rgba(37, 99, 235, 0.8)',
                            'rgba(16, 185, 129, 0.8)'
                        ],
                        borderColor: [
                            'rgb(16, 185, 129)',
                            'rgb(239, 68, 68)',
                            'rgb(37, 99, 235)',
                            'rgb(37, 99, 235)',
                            'rgb(245, 158, 11)',
                            'rgb(37, 99, 235)',
                            'rgb(16, 185, 129)'
                        ],
                        borderWidth: 1,
                        borderRadius: 6,
                        hoverBackgroundColor: [
                            'rgb(16, 185, 129)',
                            'rgb(239, 68, 68)',
                            'rgb(37, 99, 235)',
                            'rgb(37, 99, 235)',
                            'rgb(245, 158, 11)',
                            'rgb(37, 99, 235)',
                            'rgb(16, 185, 129)'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: '#1f2937',
                            titleFont: { size: 14 },
                            bodyFont: { size: 14 },
                            padding: 12,
                            boxPadding: 6
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100,
                            title: {
                                display: true,
                                text: 'Recharge Percentage',
                                font: { weight: 'bold' }
                            },
                            grid: {
                                color: 'rgba(0, 0, 0, 0.05)'
                            }
                        },
                        x: {
                            grid: {
                                display: false
                            }
                        }
                    }
                }
            });
            
            // Initialize map
            const map = L.map('map').setView([20.5937, 78.9629], 5);
            
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(map);
            
            // Add some sample markers for stations
            const stations = [
                {lat: 28.6139, lng: 77.2090, name: "New Delhi Station", level: 38.4, status: "critical"},
                {lat: 19.0760, lng: 72.8777, name: "Mumbai Station", level: 42.1, status: "normal"},
                {lat: 13.0827, lng: 80.2707, name: "Chennai Station", level: 35.8, status: "warning"},
                {lat: 22.5726, lng: 88.3639, name: "Kolkata Station", level: 40.2, status: "normal"},
                {lat: 12.9716, lng: 77.5946, name: "Bengaluru Station", level: 37.5, status: "warning"},
                {lat: 26.9124, lng: 75.7873, name: "Jaipur Station", level: 45.3, status: "critical"},
                {lat: 17.3850, lng: 78.4867, name: "Hyderabad Station", level: 39.7, status: "normal"}
            ];
            
            // Create custom icons
            const normalIcon = L.divIcon({
                className: 'custom-div-icon',
                html: "<div style='background-color: #10b981; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 4px rgba(0,0,0,0.3);'></div>",
                iconSize: [12, 12],
                iconAnchor: [6, 6]
            });
            
            const warningIcon = L.divIcon({
                className: 'custom-div-icon',
                html: "<div style='background-color: #f59e0b; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 4px rgba(0,0,0,0.3);'></div>",
                iconSize: [12, 12],
                iconAnchor: [6, 6]
            });
            
            const criticalIcon = L.divIcon({
                className: 'custom-div-icon',
                html: "<div style='background-color: #ef4444; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 4px rgba(0,0,0,0.3);'></div>",
                iconSize: [12, 12],
                iconAnchor: [6, 6]
            });
            
            stations.forEach(station => {
                let icon;
                if (station.status === "normal") icon = normalIcon;
                else if (station.status === "warning") icon = warningIcon;
                else icon = criticalIcon;
                
                L.marker([station.lat, station.lng], {icon: icon})
                    .addTo(map)
                    .bindPopup(`
                        <div style="min-width: 200px;">
                            <h3 style="margin: 0 0 12px; color: #1f2937;">${station.name}</h3>
                            <p style="margin: 8px 0;"><strong>Water Level:</strong> ${station.level}m</p>
                            <p style="margin: 8px 0;"><strong>Status:</strong> <span style="color: ${station.status === 'normal' ? '#10b981' : station.status === 'warning' ? '#f59e0b' : '#ef4444'}">${station.status.charAt(0).toUpperCase() + station.status.slice(1)}</span></p>
                            <button style="background: #2563eb; color: white; border: none; padding: 8px 12px; border-radius: 6px; width: 100%; margin-top: 12px; cursor: pointer;">View Details</button>
                        </div>
                    `);
            });
            
            // Add legend
            const legend = L.control({position: 'bottomright'});
            legend.onAdd = function(map) {
                const div = L.DomUtil.create('div', 'map-legend');
                div.innerHTML = `
                    <h4 style="margin: 0 0 12px;">Station Status</h4>
                    <div class="legend-item">
                        <div class="legend-color" style="background: #10b981;"></div>
                        <span>Normal</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: #f59e0b;"></div>
                        <span>Warning</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: #ef4444;"></div>
                        <span>Critical</span>
                    </div>
                `;
                return div;
            };
            legend.addTo(map);
        });