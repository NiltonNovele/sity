# Sity Creative Agency — website

React + Vite + wouter + framer-motion + lucide-react + sonner.

    npm install
    npm run dev      # local
    npm run build    # type-check + production build to /dist

Routes: / · /about · /services · /portfolio · /insights · /contact (+ /privacidade, /cookies, /termos placeholders).
Edit copy and data in `client/src/components/sity.tsx` (partners, projects, contacts) and `client/src/pages/*`.
Forms open WhatsApp with the message pre-filled until a backend/email endpoint is connected (`send()` in sity.tsx).
