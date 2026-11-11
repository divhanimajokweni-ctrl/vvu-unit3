import { NextResponse } from 'next/server'
import axios from 'axios'

// Configuration - should come from environment variables
const BRIDGE_URL = process.env.WHATSAPP_BRIDGE_URL || 'http://localhost:3000'

// Verify gateway token with bridge
const verifyToken = async (token: string): Promise<boolean> => {
  try {
    const response = await axios.get(`${BRIDGE_URL}/token`, {
      timeout: 5000,
    })
    return response.data.token === token
  } catch {
    return false
  }
}

// POST handler for WhatsApp webhook
// This receives messages from the bridge and forwards them to the app
export async function POST(request: Request) {
  try {
    const { token, event } = await request.json()
    
    // Validate token
    const isValid = await verifyToken(token)
    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid gateway token' },
        { status: 401 }
      )
    }
    
    // Validate event structure
    if (!event || !event.type || !event.from) {
      return NextResponse.json(
        { error: 'Invalid event structure' },
        { status: 400 }
      )
    }
    
    // Process WhatsApp message
    if (event.type === 'whatsapp_message') {
      // Here you would typically:
      // 1. Store the message in your database
      // 2. Trigger any business logic
      // 3. Send a response if needed
      
      console.log('[HANDLER] Received WhatsApp message:', {
        from: event.from,
        body: event.body,
        timestamp: event.timestamp,
      })
      
      // Example: Echo back to sender (via bridge)
      if (event.body?.toLowerCase() === 'ping') {
        await axios.post(`${BRIDGE_URL}/send`, {
          token,
          to: event.from,
          message: 'pong',
        }, { timeout: 5000 })
      }
      
      return NextResponse.json(
        { 
          success: true, 
          message: 'Message processed',
          event,
        }
      )
    }
    
    return NextResponse.json(
      { error: 'Unsupported event type' },
      { status: 400 }
    )
    
  } catch (error: any) {
    console.error('[HANDLER] Error:', error.message)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

// GET handler for health check
export async function GET() {
  return NextResponse.json(
    { 
      status: 'ok',
      bridgeUrl: BRIDGE_URL,
    }
  )
}
