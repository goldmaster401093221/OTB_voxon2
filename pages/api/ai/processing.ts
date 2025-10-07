import type { NextApiRequest, NextApiResponse } from 'next'

interface AIProcessingData {
  timestamp: number
  frameId: number
  objects: Array<{
    id: string
    type: string
    confidence: number
    boundingBox: { x: number, y: number, width: number, height: number }
    metadata: Record<string, any>
  }>
  sceneAnalysis: {
    environment: string
    lighting: string
    activity: string
    riskLevel: 'low' | 'medium' | 'high'
  }
  performance: {
    processingTime: number
    fps: number
    latency: number
  }
}

// Simulate realistic AI processing results
function generateAIProcessingData(frameId: number): AIProcessingData {
  const scenarios = [
    {
      environment: 'office',
      objects: [
        { id: 'desk_001', type: 'furniture', confidence: 0.95, x: 0.1, y: 0.3, w: 0.2, h: 0.1, metadata: { material: 'wood', condition: 'good' }},
        { id: 'monitor_001', type: 'electronics', confidence: 0.88, x: 0.15, y: 0.25, w: 0.08, h: 0.06, metadata: { brand: 'Dell', resolution: '4K' }},
        { id: 'person_001', type: 'person', confidence: 0.92, x: 0.7, y: 0.2, w: 0.15, h: 0.4, metadata: { pose: 'sitting', activity: 'typing' }}
      ],
      lighting: 'artificial',
      activity: 'working',
      riskLevel: 'low' as const
    },
    {
      environment: 'industrial',
      objects: [
        { id: 'machine_001', type: 'equipment', confidence: 0.97, x: 0.2, y: 0.2, w: 0.3, h: 0.2, metadata: { type: 'CNC', status: 'operational' }},
        { id: 'safety_zone_001', type: 'zone', confidence: 0.89, x: 0.1, y: 0.1, w: 0.4, h: 0.3, metadata: { classification: 'restricted', risk: 'high' }},
        { id: 'operator_001', type: 'person', confidence: 0.94, x: 0.6, y: 0.3, w: 0.12, h: 0.35, metadata: { equipment: 'hard_hat', position: 'safe' }}
      ],
      lighting: 'industrial',
      activity: 'manufacturing',
      riskLevel: 'medium' as const
    },
    {
      environment: 'medical',
      objects: [
        { id: 'patient_001', type: 'person', confidence: 0.96, x: 0.4, y: 0.3, w: 0.2, h: 0.5, metadata: { condition: 'stable', vitals: 'normal' }},
        { id: 'monitor_001', type: 'equipment', confidence: 0.91, x: 0.7, y: 0.2, w: 0.15, h: 0.1, metadata: { type: 'vital_signs', reading: 'stable' }},
        { id: 'bed_001', type: 'furniture', confidence: 0.93, x: 0.35, y: 0.4, w: 0.3, h: 0.15, metadata: { type: 'hospital_bed', position: 'flat' }}
      ],
      lighting: 'clinical',
      activity: 'monitoring',
      riskLevel: 'low' as const
    },
    {
      environment: 'educational',
      objects: [
        { id: 'board_001', type: 'surface', confidence: 0.94, x: 0.1, y: 0.1, w: 0.4, h: 0.3, metadata: { type: 'interactive', content: 'mathematics' }},
        { id: 'student_001', type: 'person', confidence: 0.87, x: 0.3, y: 0.5, w: 0.1, h: 0.3, metadata: { attention: 'focused', activity: 'learning' }},
        { id: 'student_002', type: 'person', confidence: 0.85, x: 0.7, y: 0.5, w: 0.1, h: 0.3, metadata: { attention: 'distracted', activity: 'note_taking' }},
        { id: 'teacher_001', type: 'person', confidence: 0.92, x: 0.5, y: 0.2, w: 0.12, h: 0.35, metadata: { activity: 'teaching', gesture: 'pointing' }}
      ],
      lighting: 'classroom',
      activity: 'teaching',
      riskLevel: 'low' as const
    }
  ]
  
  const scenarioIndex = Math.floor(frameId / 90) % scenarios.length // Change every 3 seconds at 30fps
  const scenario = scenarios[scenarioIndex]
  
  // Add some randomness and movement to objects
  const processedObjects = scenario.objects.map(obj => ({
    ...obj,
    confidence: Math.max(0.7, obj.confidence + (Math.random() - 0.5) * 0.1),
    boundingBox: {
      x: Math.max(0, Math.min(0.9, obj.x + (Math.random() - 0.5) * 0.02)),
      y: Math.max(0, Math.min(0.9, obj.y + (Math.random() - 0.5) * 0.02)),
      width: obj.w,
      height: obj.h
    }
  }))
  
  // Simulate processing performance
  const baseProcessingTime = 15 + Math.random() * 10 // 15-25ms
  const fps = 28 + Math.random() * 4 // 28-32 FPS
  const latency = 45 + Math.random() * 20 // 45-65ms
  
  return {
    timestamp: Date.now(),
    frameId,
    objects: processedObjects,
    sceneAnalysis: {
      environment: scenario.environment,
      lighting: scenario.lighting,
      activity: scenario.activity,
      riskLevel: scenario.riskLevel
    },
    performance: {
      processingTime: baseProcessingTime,
      fps,
      latency
    }
  }
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  
  const frameId = parseInt(req.query.frameId as string) || 0
  const aiData = generateAIProcessingData(frameId)
  
  res.status(200).json(aiData)
}
