import { useState } from 'react'
import ellipse from '../assets/Ellipse 1.svg'
import userAvatar from '../assets/user-avatar.svg'
import './UserMenu.css'

function UserMenu() {
    // Состояние определяет, открыто ли выпадающее меню
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="user-menu">
            <button
                className="user-menu__button"
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-haspopup="true"
                aria-label="User menu"
            >
                <span className="user-menu__avatar">
                    <img src={ellipse} alt="" />
                    <img src={userAvatar} alt="User avatar" />
                </span>

                <span className="user-menu__arrow">
                    <span
                        className={`user-menu__arrow-icon ${
                            isOpen ? 'user-menu__arrow-icon--open' : ''
                        }`}
                    />
                </span>
            </button>

            {/* Выпадающее меню пользователя */}
            {isOpen && (
                <div className="user-menu__dropdown">
                    <button
                        type="button"
                        className="user-menu__item"
                        onClick={() => setIsOpen(false)}
                    >
                        My account
                    </button>

                    <button
                        type="button"
                        className="user-menu__item"
                        onClick={() => setIsOpen(false)}
                    >
                        Log out
                    </button>
                </div>
            )}
        </div>
    )
}

export default UserMenu
