import { fireEvent, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import UserMenu from './UserMenu'

describe('UserMenu', () => {
    test('is closed initially', () => {
        render(<UserMenu />)

        expect(
            screen.getByRole('button', { name: 'User menu' }),
        ).toHaveAttribute('aria-expanded', 'false')
        expect(screen.queryByText('My account')).not.toBeInTheDocument()
    })

    test('opens when the user menu button is clicked', () => {
        render(<UserMenu />)

        fireEvent.click(screen.getByRole('button', { name: 'User menu' }))

        expect(
            screen.getByRole('button', { name: 'User menu' }),
        ).toHaveAttribute('aria-expanded', 'true')
        expect(screen.getByText('My account')).toBeInTheDocument()
        expect(screen.getByText('Log out')).toBeInTheDocument()
    })

    test('closes after selecting a menu item', () => {
        render(<UserMenu />)

        fireEvent.click(screen.getByRole('button', { name: 'User menu' }))
        fireEvent.click(screen.getByText('My account'))

        expect(
            screen.getByRole('button', { name: 'User menu' }),
        ).toHaveAttribute('aria-expanded', 'false')
        expect(screen.queryByText('My account')).not.toBeInTheDocument()
    })
})
