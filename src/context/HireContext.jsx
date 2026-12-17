import { createContext, useCallback, useContext, useState } from 'react'
import HireModal from '../components/HireModal'

const HireContext = createContext({ openHire: () => {} })

// Lets any component open the Hire Me pop-up with useHire().openHire().
export const HireProvider = ({ children }) => {
  const [open, setOpen] = useState(false)
  const openHire = useCallback(() => setOpen(true), [])
  const close = useCallback(() => setOpen(false), [])
  return (
    <HireContext.Provider value={{ openHire }}>
      {children}
      <HireModal open={open} onClose={close} />
    </HireContext.Provider>
  )
}

export const useHire = () => useContext(HireContext)
