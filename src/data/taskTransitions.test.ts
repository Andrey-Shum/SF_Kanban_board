import { taskTransitions } from './taskTransitions'

describe('taskTransitions', () => {
    test('allows moving tasks only to the next column', () => {
        expect(taskTransitions.backlog).toEqual(['ready'])
        expect(taskTransitions.ready).toEqual(['in-progress'])
        expect(taskTransitions['in-progress']).toEqual(['finished'])
        expect(taskTransitions.finished).toEqual([])
    })
})
