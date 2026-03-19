import { describe, it, expect, vi, beforeEach } from 'vitest'
import { FluxerService } from './fluxer'
import axios from 'axios'

vi.mock('axios', () => {
  return {
    default: {
      create: vi.fn(() => ({
        post: vi.fn(),
        get: vi.fn(),
        defaults: {
          headers: {
            common: {}
          }
        }
      }))
    }
  }
})

describe('FluxerService', () => {
  let service: FluxerService
  let mockApi: any

  beforeEach(() => {
    vi.clearAllMocks()
    service = new FluxerService('https://api.fluxer.app')
    mockApi = (axios.create as any).mock.results[0].value
  })

  it('should login successfully and return a token', async () => {
    const mockToken = 'mock-token'
    mockApi.post.mockResolvedValueOnce({ data: { token: mockToken } })
    
    const token = await service.login('testuser', 'password')
    
    expect(mockApi.post).toHaveBeenCalledWith('/auth/login', {
      username: 'testuser',
      password: 'password'
    })
    expect(token).toBe(mockToken)
    expect(mockApi.defaults.headers.common['Authorization']).toBe(`Bearer ${mockToken}`)
  })

  it('should fetch servers', async () => {
    const mockServers = [{ id: '1', name: 'Test Server' }]
    mockApi.get.mockResolvedValueOnce({ data: mockServers })
    
    const servers = await service.fetchServers()
    
    expect(mockApi.get).toHaveBeenCalledWith('/servers')
    expect(servers).toEqual(mockServers)
  })
})
