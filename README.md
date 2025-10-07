# Voxon2 - Holographic AI Streaming Platform

A Next.js-based platform for simulating and streaming holographic AI experiences with real-time object detection and scene analysis.

## Features

### 🎭 Holographic AI Simulation
- **Real-time Object Detection** - Simulates AI-powered object recognition with confidence scores
- **Scene Analysis** - Dynamic environment classification (Office, Industrial, Medical, Educational)
- **Holographic Overlays** - 3D-like visual effects with glowing objects and animated elements
- **Multiple Scenarios** - Rotating between different realistic environments

### 🚀 Live Streaming
- **MJPEG Stream** - Real-time video streaming at 30 FPS
- **AI Processing Pipeline** - Simulated ML inference with performance metrics
- **Holographic Rendering** - SVG-based 3D effects with animations
- **Performance Monitoring** - Live latency, FPS, and processing time metrics

### 🎨 Modern UI
- **Responsive Design** - Works on desktop and mobile devices
- **Real-time Dashboard** - Live AI processing statistics and logs
- **Dark Theme** - Professional holographic aesthetic
- **Interactive Controls** - AI processing toggles and settings

## Quick Start

### 1. Installation
```bash
cd voxon2
npm install
```

### 2. Configuration
Create a `.env.local` file with your settings:
```env
# Enable simulation mode for demo
USE_SIMULATION=true

# For real HoloLens 2 connection:
# HL_HOST=192.168.1.100
# DP_USER=your_username
# DP_PASSWORD=your_password
```

### 3. Run the Application
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the holographic AI streaming platform.

## API Endpoints

### Streaming
- `GET /api/stream/holographic` - Main holographic AI stream (MJPEG)
- `GET /api/stream/mjpeg` - Redirects to holographic stream in simulation mode
- `GET /api/stream/mp4` - MP4 stream endpoint (for real HoloLens)

### AI Processing
- `GET /api/ai/processing?frameId=123` - Get AI processing results for specific frame

### Mock Data
- `GET /api/mock/stats` - Live streaming statistics
- `GET /api/mock/stream` - Basic mock stream

## Simulation Features

### Environment Scenarios
The simulation cycles through 4 different environments:

1. **Office Environment**
   - Desk, monitor, and person detection
   - Professional workspace analysis
   - Low risk level

2. **Industrial Environment**
   - Machine, safety zones, and operators
   - Manufacturing activity monitoring
   - Medium risk level with safety protocols

3. **Medical Environment**
   - Patient, medical equipment, and vital signs
   - Clinical monitoring and analysis
   - Low risk with high precision requirements

4. **Educational Environment**
   - Interactive boards, students, and teachers
   - Learning activity recognition
   - Low risk with engagement tracking

### AI Processing Simulation
- **Object Detection** - Realistic confidence scores (85-98%)
- **Scene Classification** - Environment type identification
- **Performance Metrics** - Processing time, latency, FPS
- **Dynamic Updates** - Objects move and change over time

### Holographic Effects
- **3D Grid Background** - Creates depth perception
- **Glowing Objects** - SVG filters for holographic appearance
- **Animated Elements** - Rotating and floating objects
- **Real-time UI** - Live statistics and performance data

## Integration with Real HoloLens 2

To connect to a real HoloLens 2 device:

1. **Enable Device Portal** on your HoloLens 2
2. **Set Environment Variables**:
   ```env
   USE_SIMULATION=false
   HL_HOST=192.168.1.100  # Your HoloLens IP
   DP_USER=your_username
   DP_PASSWORD=your_password
   ```
3. **Configure Network** - Ensure your HoloLens and development machine are on the same network

## Customization

### Adding New Scenarios
Edit `voxon2/pages/api/stream/holographic.ts` to add new environment scenarios:

```typescript
case 4: // Your new scenario
  objects.push(
    { id: 'custom_object', type: 'cube', x: 0.5, y: 0.5, z: 0.3, 
      color: '#FF6B6B', size: 0.1, rotation: 0, 
      label: 'Custom Object', confidence: 0.9 }
  )
  break
```

### Modifying AI Processing
Update `voxon2/pages/api/ai/processing.ts` to change AI behavior:

```typescript
function generateAIProcessingData(frameId: number): AIProcessingData {
  // Your custom AI logic here
}
```

### UI Customization
Modify `voxon2/app/page.tsx` to customize the dashboard interface.

## Performance

- **Streaming**: 30 FPS at 1280x720 resolution
- **Processing**: 15-25ms AI inference time
- **Latency**: 45-65ms total latency
- **Memory**: Efficient SVG rendering with minimal memory footprint

## Technologies Used

- **Next.js 14** - React framework with API routes
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **SVG** - Vector-based holographic rendering
- **Node.js** - Server-side streaming

## License

MIT License - See LICENSE file for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For issues and questions, please open an issue on GitHub or contact the development team.