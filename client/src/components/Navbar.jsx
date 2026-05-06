// import React from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'
// import { useWeb3 } from '../context/Web3Context'
// import { useNotification } from '../context/NotificationContext'
// import { Bell, Compass, LayoutDashboard, ChevronDown } from 'lucide-react'
// import StockSearch from './StockSearch'
// import NotificationDropdown from './NotificationDropdown'
// import { useState } from 'react'

// function Navbar() {
//   const { currentUser, logout } = useAuth()
//   const { account, connectWallet } = useWeb3()
//   const { notifications } = useNotification()
//   const navigate = useNavigate()
//   const [showNotifications, setShowNotifications] = useState(false)

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   }

//   return (
//     <nav className="glass" style={{
//       position: 'fixed', top: 0, width: '100%', zIndex: 1000,
//       padding: '0.75rem 0',
//       borderBottom: '1px solid var(--border)'
//     }}>
//       <div className="container flex justify-between items-center">
//         {/* Logo */}
//         <Link to="/" className="text-xl font-bold flex items-center gap-2" style={{ flexShrink: 0 }}>
//           <div style={{
//             width: '32px', height: '32px',
//             background: 'linear-gradient(135deg, var(--accent-primary), #06b6d4)',
//             borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
//             fontSize: '1rem'
//           }}>📈</div>
//           TradeNest
//         </Link>

//         {/* Center: Search */}
//         <div style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '0 1rem' }}>
//           <StockSearch />
//         </div>

//         {/* Right: Nav links */}
//         <div className="flex items-center gap-4" style={{ flexShrink: 0 }}>
//           <Link to="/explore" className="flex items-center gap-1 text-sm text-muted hover:text-white transition">
//             <Compass size={16} /> Explore
//           </Link>

//           {currentUser ? (
//             <div className="flex items-center gap-4">
//               <Link to="/" className="flex items-center gap-1 text-sm text-muted hover:text-white transition">
//                 <LayoutDashboard size={16} /> Dashboard
//               </Link>
//               <Link to="/portfolio" className="text-sm text-muted hover:text-white transition">Portfolio</Link>
              
//               {/* Notification Bell */}
//               <div style={{ position: 'relative' }}>
//                 <div 
//                   onClick={() => setShowNotifications(!showNotifications)}
//                   style={{ cursor: 'pointer' }} 
//                   className="text-muted hover:text-white transition"
//                 >
//                   <Bell size={18} />
//                   {notifications.length > 0 && (
//                     <span style={{
//                       position: 'absolute', top: '-6px', right: '-6px',
//                       background: 'var(--danger)', color: 'white',
//                       fontSize: '10px', width: '15px', height: '15px',
//                       borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
//                       fontWeight: 700
//                     }}>
//                       {notifications.length}
//                     </span>
//                   )}
//                 </div>
//                 {showNotifications && <NotificationDropdown onClose={() => setShowNotifications(false)} />}
//               </div>

//               <div className="text-sm font-bold" style={{
//                 background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)',
//                 borderRadius: 'var(--radius-full)', padding: '0.3rem 0.85rem',
//                 color: 'var(--accent-primary)'
//               }}>
//                 ${currentUser.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
//               </div>
//               <button onClick={handleLogout} className="btn btn-outline text-sm">Logout</button>
//             </div>
//           ) : (
//             <div className="flex items-center gap-4">
//               <Link to="/login" className="text-sm text-muted hover:text-white transition">Login</Link>
//               <Link to="/signup" className="btn btn-primary text-sm">Signup</Link>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   )
// }

// export default Navbar




import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useWeb3 } from '../context/Web3Context'
import { useNotification } from '../context/NotificationContext'
import { Bell, Compass, LayoutDashboard } from 'lucide-react'
import StockSearch from './StockSearch'
import NotificationDropdown from './NotificationDropdown'

function Navbar() {
  const { currentUser, logout } = useAuth()
  const { account, connectWallet } = useWeb3()
  const { notifications } = useNotification()
  const navigate = useNavigate()
  const [showNotifications, setShowNotifications] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav
      className="glass"
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 1000,
        padding: '0.75rem 0',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="container flex justify-between items-center">
        
        {/* Logo + Name */}
        <Link
          to="/"
          className="text-xl font-bold flex items-center gap-2"
          style={{ flexShrink: 0 }}
        >
          <img
            src="/tradenst.jpeg"
            alt="TradeNest Logo"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              objectFit: 'cover',
            }}
          />
          <span>
            Trade<span style={{ color: '#22c55e' }}>Nest</span>
          </span>
        </Link>

        {/* Center: Search */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            padding: '0 1rem',
          }}
        >
          <StockSearch />
        </div>

        {/* Right: Nav links */}
        <div className="flex items-center gap-4" style={{ flexShrink: 0 }}>
          <Link
            to="/explore"
            className="flex items-center gap-1 text-sm text-muted hover:text-white transition"
          >
            <Compass size={16} /> Explore
          </Link>

          {currentUser ? (
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="flex items-center gap-1 text-sm text-muted hover:text-white transition"
              >
                <LayoutDashboard size={16} /> Dashboard
              </Link>

              <Link
                to="/portfolio"
                className="text-sm text-muted hover:text-white transition"
              >
                Portfolio
              </Link>

              {/* Notifications */}
              <div style={{ position: 'relative' }}>
                <div
                  onClick={() => setShowNotifications(!showNotifications)}
                  style={{ cursor: 'pointer' }}
                  className="text-muted hover:text-white transition"
                >
                  <Bell size={18} />
                  {notifications.length > 0 && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '-6px',
                        right: '-6px',
                        background: 'var(--danger)',
                        color: 'white',
                        fontSize: '10px',
                        width: '15px',
                        height: '15px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                      }}
                    >
                      {notifications.length}
                    </span>
                  )}
                </div>

                {showNotifications && (
                  <NotificationDropdown
                    onClose={() => setShowNotifications(false)}
                  />
                )}
              </div>

              {/* Balance */}
              <div
                className="text-sm font-bold"
                style={{
                  background: 'rgba(16,185,129,0.15)',
                  border: '1px solid rgba(16,185,129,0.3)',
                  borderRadius: 'var(--radius-full)',
                  padding: '0.3rem 0.85rem',
                  color: 'var(--accent-primary)',
                }}
              >
                ${currentUser.balance.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}
              </div>

              <button
                onClick={handleLogout}
                className="btn btn-outline text-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="text-sm text-muted hover:text-white transition"
              >
                Login
              </Link>
              <Link to="/signup" className="btn btn-primary text-sm">
                Signup
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar