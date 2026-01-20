import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './App.css'

const menuData = [
  {
    id: 1,
    name: 'THE ROSWELL',
    description: 'Top secret blend from Area 51. Classified ingredients. The truth is in here.',
    price: '$4.51',
    image: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=400&h=400&fit=crop'
  },
  {
    id: 2,
    name: 'E.T. PHONE FOAM',
    description: 'Glowing espresso with cosmic milk foam. Makes you want to phone home.',
    price: '$3.82',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop'
  },
  {
    id: 3,
    name: 'MULDER\'S MOCHA',
    description: 'I want to believe... this is the best mocha in the galaxy. Trust no one else.',
    price: '$5.00',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=400&fit=crop'
  },
  {
    id: 4,
    name: 'CLOSE ENCOUNTERS',
    description: 'Third kind of caffeine experience. Mysterious vanilla notes from beyond.',
    price: '$4.77',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=400&fit=crop'
  }
]

function MenuItem({ item, onClick, index }) {
  return (
    <motion.div
      className="menu-item"
      onClick={() => onClick(item)}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{
        y: -10,
        transition: {
          type: "spring",
          stiffness: 300,
          damping: 20
        }
      }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="menu-item-image">
        <img src={item.image} alt={item.name} />
      </div>
      <div className="menu-item-info">
        <span className="menu-item-name">{item.name}</span>
        <span className="menu-item-price">{item.price}</span>
      </div>
    </motion.div>
  )
}

function Modal({ item, onClose }) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="modal-overlay"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="modal"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="modal-image">
              <motion.img
                src={item.image}
                alt={item.name}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="modal-content">
              <div className="modal-header">
                <motion.h2
                  className="modal-name"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                >
                  {item.name}
                </motion.h2>
                <motion.span
                  className="modal-price"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                >
                  {item.price}
                </motion.span>
              </div>
              <motion.p
                className="modal-description"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                {item.description}
              </motion.p>
              <motion.button
                className="modal-close"
                onClick={onClose}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                CLOSE
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function App() {
  const [selectedItem, setSelectedItem] = useState(null)

  return (
    <div className="container">
      <motion.header
        className="header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>CAFE MENU</h1>
        <p className="address">123 Classic Street, Coffee City, 12345</p>
      </motion.header>

      <main className="menu-grid">
        {menuData.map((item, index) => (
          <MenuItem
            key={item.id}
            item={item}
            index={index}
            onClick={setSelectedItem}
          />
        ))}
      </main>


      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <p>CLASSIC CAFE MENU</p>
      </motion.footer>

      <Modal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  )
}

export default App
