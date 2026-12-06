import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import MenuSection from './components/MenuSection'
import WhyClubO7Section from './components/WhyClubO7Section'
import GallerySection from './components/GallerySection'
import ReviewsSection from './components/ReviewsSection'
import LocationContactSection from './components/LocationContactSection'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'
import OwnerConfigModal from './components/OwnerConfigModal'
import { DEFAULT_CAFE_CONFIG } from './data/cafeConfig'
import { DEFAULT_DEMO_MENU } from './data/menuData'

const CONFIG_STORAGE_KEY = 'club07_cafe_config_v1'
const MENU_STORAGE_KEY = 'club07_demo_menu_v1'

export default function App() {
  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(CONFIG_STORAGE_KEY)
      return saved ? { ...DEFAULT_CAFE_CONFIG, ...JSON.parse(saved) } : DEFAULT_CAFE_CONFIG
    } catch {
      return DEFAULT_CAFE_CONFIG
    }
  })

  const [menuItems, setMenuItems] = useState(() => {
    try {
      const saved = localStorage.getItem(MENU_STORAGE_KEY)
      return saved ? JSON.parse(saved) : DEFAULT_DEMO_MENU
    } catch {
      return DEFAULT_DEMO_MENU
    }
  })

  const [ownerModalOpen, setOwnerModalOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config))
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [config])

  useEffect(() => {
    try {
      localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(menuItems))
    } catch {
      // Ignore storage quota errors
    }
  }, [menuItems])

  const handleUpdateMenuItem = (updated) => {
    setMenuItems((prev) => prev.map((item) => (item.id === updated.id ? updated : item)))
  }

  const handleAddMenuItem = (item) => {
    setMenuItems((prev) => [item, ...prev])
  }

  const handleDeleteMenuItem = (id) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleResetMenu = () => {
    setMenuItems(DEFAULT_DEMO_MENU)
  }

  const handleResetConfig = () => {
    setConfig(DEFAULT_CAFE_CONFIG)
  }

  return (
    <div className="min-h-screen bg-[#F1E9D9] text-[#292720]">
      <Navbar config={config} onOpenOwnerConfig={() => setOwnerModalOpen(true)} />

      <main>
        <HeroSection config={config} />
        <AboutSection />
        <MenuSection
          menuItems={menuItems}
          onUpdateItem={handleUpdateMenuItem}
          onAddItem={handleAddMenuItem}
          onDeleteItem={handleDeleteMenuItem}
          onResetMenu={handleResetMenu}
        />
        <WhyClubO7Section />
        <GallerySection photos={config.photos} />
        <ReviewsSection config={config} />
        <LocationContactSection
          config={config}
          onOpenOwnerConfig={() => setOwnerModalOpen(true)}
        />
      </main>

      <Footer config={config} />
      <FloatingActions config={config} />

      <OwnerConfigModal
        isOpen={ownerModalOpen}
        config={config}
        onClose={() => setOwnerModalOpen(false)}
        onSave={setConfig}
        onReset={handleResetConfig}
      />
    </div>
  )
}
