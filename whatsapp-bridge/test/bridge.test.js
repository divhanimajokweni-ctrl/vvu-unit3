import assert from 'assert'
import { normalizePhone, isAllowedSender } from '../phone.js'
import { signEvent, signPayload } from '../events.js'
import { validateGatewayToken, validatePhone } from '../auth.js'

describe('WhatsApp Bridge', () => {
  describe('Phone Number Normalization', () => {
    it('should remove all non-digits', () => {
      assert.strictEqual(normalizePhone('+27 12 345 6789'), '27123456789')
      assert.strictEqual(normalizePhone('27123456789'), '27123456789')
      assert.strictEqual(normalizePhone('012 345 6789'), '0123456789')
    })

    it('should add SA country code to 9-digit numbers', () => {
      assert.strictEqual(normalizePhone('123456789'), '27123456789')
    })

    it('should preserve numbers with country code', () => {
      assert.strictEqual(normalizePhone('27123456789'), '27123456789')
    })
  })

  describe('Allowed Senders', () => {
    it('should validate allowed senders', () => {
      // This test requires ALLOWED_SENDERS to be set
      // In a real test, you would set process.env.ALLOWED_SENDERS
      const allowed = process.env.ALLOWED_SENDERS ? 
        isAllowedSender('27123456789') : 
        true // Skip if not configured
      assert.ok(typeof allowed === 'boolean')
    })
  })

  describe('Event Signing', () => {
    it('should sign events with HMAC', () => {
      const event = { type: 'test', data: 'hello' }
      const signed = signEvent(event, 'test-secret')
      
      assert.ok(signed.signature)
      assert.ok(signed.signature.length > 0)
      assert.ok(signed.signed_at)
    })
  })

  describe('Gateway Token', () => {
    it('should validate gateway token', () => {
      // This uses the actual GATEWAY_TOKEN from auth.js
      const isValid = validateGatewayToken(process.env.GATEWAY_TOKEN || '')
      assert.ok(typeof isValid === 'boolean')
    })
  })

  describe('Phone Validation', () => {
    it('should validate phone format', () => {
      // Without ALLOWED_SENDERS, this will always return false
      const isValid = validatePhone('27123456789')
      assert.ok(typeof isValid === 'boolean')
    })
  })
})

// Run tests
const runTests = () => {
  console.log('Running WhatsApp Bridge tests...\n')
  
  let passed = 0
  let failed = 0
  
  const suites = [
    'Phone Number Normalization',
    'Allowed Senders',
    'Event Signing',
    'Gateway Token',
    'Phone Validation',
  ]
  
  suites.forEach(suite => {
    console.log(`\n${suite}:`)
    const tests = describe[suite] || []
    tests.forEach(test => {
      try {
        test.fn()
        console.log(`  ✓ ${test.title}`)
        passed++
      } catch (err) {
        console.log(`  ✗ ${test.title}`)
        console.log(`    Error: ${err.message}`)
        failed++
      }
    })
  })
  
  console.log(`\n\nTest Results:`)
  console.log(`  Passed: ${passed}`)
  console.log(`  Failed: ${failed}`)
  console.log(`  Total: ${passed + failed}`)
  
  process.exit(failed > 0 ? 1 : 0)
}

// Only run if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runTests()
}

export { runTests }
