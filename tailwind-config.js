tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                primary: '#0052CC',
                'primary-dark': '#003D99',
                'primary-light': '#E5EFFF',
                action: '#10B981',
                bglight: '#F8FAFC',
                textMain: '#1E293B',
                textMuted: '#64748B',
            },
            boxShadow: {
                'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
                'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
            }
        }
    }
}
