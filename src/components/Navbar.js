import React from 'react'
import { Link } from 'gatsby'
/* import facebook from '../img/social/facebook.svg' */
import logo from '../img/OEJ_logo_01_RGB_20200227.svg'

const Navbar = class extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      active: false,
      navBarActiveClass: '',
    }
  }

  toggleHamburger() {
    // toggle the active boolean in the state
    this.setState(
      {
        active: !this.state.active,
      },
      // after state has been updated,
      () => {
        // set the class in state for the navbar accordingly
        this.state.active
          ? this.setState({
              navBarActiveClass: 'is-active',
            })
          : this.setState({
              navBarActiveClass: '',
            })
      }
    )
  }

  render() {
    return (
      <nav
        className="navbar is-transparent"
        role="navigation"
        aria-label="main-navigation"
      >
        <div className="container">
          <div className="navbar-brand">
            <Link to="/" className="navbar-item" title="Logo">
              <img
                src={logo}
                alt="Open Education Japan"
                style={{ width: '88px' }}
              />
            </Link>
            {/* Hamburger menu */}
            <button className={`navbar-burger burger ${this.state.navBarActiveClass}`} aria-label="Nav button" data-target="navMenu" onClick={() => this.toggleHamburger()} tabIndex={0}>

              <span />
              <span />
              <span />
            </button>
          </div>
          <div
            id="navMenu"
            className={`navbar-menu ${this.state.navBarActiveClass}`}
          >
            <div className="navbar-start has-text-centered">
              <Link className="navbar-item" to="/about">
                About
              </Link>
              <Link className="navbar-item" to="/history">
                History
              </Link>
              <Link className="navbar-item" to="/members">
                Members
              </Link>
              <Link className="navbar-item" to="/news">
                News and Updates
              </Link>
              <Link className="navbar-item" to="/search">
                Search
              </Link>
              <a className="navbar-item" title="OEGlobal 2028 in Japan" href="/oeglobal2028/">
              OEGlobal 2028 in Japan</a>
            </div>
          </div>
        </div>
      </nav>
    )
  }
}

export default Navbar
