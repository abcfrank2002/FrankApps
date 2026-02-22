import { Store, MenuItem } from './types';

export const STORES: Store[] = [
  {
    id: '1',
    name: 'Gourmet Pizza Palace',
    category: 'Italian • Pizza • $$',
    rating: 4.9,
    reviews: '1.2k+',
    deliveryTime: '25-35 min',
    deliveryFee: '$1.99 Delivery',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsHqYf4mWRmBlLDS8AKiHwy9uigpxf38CZidkNPWqt4cCb1M6oL0yUoFF9P9uc5qj928qB4FZ0WrBiiu7FKlQy54iJceLIHWqzxo6vGCpNnhH_RPMhVW-tNQRBmpk5EqV7TWp4uqisEkBqQPb43bkIH0sv_VPeu50xk92CqwmvPnTIrLdci-CguDdifHmleLHcwB1Ks4vtNH0GSKDpFAC8Rxh4DhoUAuRIx8htjQB9IagKdbaJeJmgk7ifVDYFIAisBSYhmYdxKLo',
    tags: ['TOP RATED'],
    promos: ['$5 off orders over $30', 'Free Item']
  },
  {
    id: '2',
    name: 'Sakura Japanese Fusion',
    category: 'Japanese • Sushi • $$$',
    rating: 4.7,
    reviews: '800+',
    deliveryTime: '35-50 min',
    deliveryFee: 'Free Delivery',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3qtJuknEhiu_Uo5IYRmbetyQMIj9EBVVwhW4nrpOxlze9h1tvcjZGi7aQ4L0JsCi_mryOdLoasDiXvCzRff9IAjQTqcBhts3TqEZLMBd3cZ9ra3EfgzXMlSXhGtAjDipyIQ2jsiHd_Y-nXhrjVdAOM7VvOkCSuc8SCtlQFQb5aOxISQ3K0BsCqIyIg7yiraLxux9c6SLAKfR21H6zrLhWFH7i1sCPsf42fvBSUvfBPUKQfc2yr2xOCFSswXHhzMc69aINqKFjef0',
    tags: ['MUST TRY'],
    promos: ['Spend $40, get $8 off']
  },
  {
    id: '3',
    name: 'The Burger Project',
    category: 'American • Burgers • $',
    rating: 4.5,
    reviews: '2k+',
    deliveryTime: '15-25 min',
    deliveryFee: '$0.99 Delivery',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB38LsZyWSp1b9njBboYqJMJoDVkteJnD--nr3RPf5J9guVKIOSVOPcfc9v1TBgNmLm-rfriiJ80fmY_EhIu0GIUQQU919_isLYKL79HbAMwoni03APIeAetXlt-m4jW1iDFY2cEVcnoD7uhZm4yYJ8qT504qkN0-FIrmTKI1_fDNYkBhwUDDPmNwg_J4XLgBPMwkyjxKoLIxCcIcXyOJeB6GmShDYhvk66bwQoJCBXeDF5cW6eFFdfhL_PguQd1ncvOPobC8Bgw-8',
    tags: ['BOGO'],
    promos: ['Buy 1 Get 1 Free']
  }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Classic Cheeseburger',
    description: 'Angus beef, aged cheddar, lettuce, tomato, onion, secret sauce.',
    price: 12.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfoTL3pqwQT8yYH-ns04ocFbUSCfE8MuauWQYfxOZnS0oOcUJv1oMED2RE6dVSNnLuZqr0g1VfbLoxR0bYeazRMYvCztD2HymYHplVcdhC1Tq6UkKOqWdsqGEQHs5vBPEOY2iUcuOBIAtgG5kyjW_u0BcYQUoaBMO1upeeOA5SFjwR0lNanfmKJ-8DTj_gmxFGfFhRUjpiwDvqJV4Z6aaK7hRZoADelHuDcKaPWNVFtzLEBNh4qF8dKoj8GeA1YYL09a9OJcGj5gE',
    category: 'Popular'
  },
  {
    id: 'm2',
    name: 'Spicy Crispy Chicken',
    description: 'Buttermilk chicken, spicy mayo, pickles, shredded lettuce.',
    price: 11.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhhueGHv5E9vGaol8kZPoEw-HQ1bUiyT_Kjlw92yNtuunTZJN05zij8fniRrXPRhxShfuHkIqbPHB8BqKxZCApMbvYQ7QsCqDOZ2z4oijH1hIHtl-1Tl3bIfYqj9hpMcvKfdSuUROBCuUv-q-6sVGgx0TcOb3OoHM0zge1VpyP8fLzkJHo3F2jw0IrKDpRhlj_aoCgSZ25-VQc-d8uX1S7ITsmIkQsrRaZWmGo60oGMPNLln_6p-fwpUOaTVhIcjCSyVdypYKuR00',
    category: 'Popular'
  },
  {
    id: 'm3',
    name: 'Truffle Mushroom Swiss',
    description: 'Sautéed mushrooms, Swiss cheese, truffle aioli, toasted brioche.',
    price: 14.25,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6oFeUhdeC60D02rzQYO3WqrtkLJnma8n6Y0iXbomi5tOTK7emQxMQ5ZKICVS4Ss4IxDbRtHCbH7R_RRHtbKDS6_rggAs_Kliej51Xw5OdurjKZ1Oism5XwRSQKS43Nt_DyjRaEPLbfrWee-GstYK-NQhAdSEB_YSt802r5VFJLdR5_hMKn8I_wh6v50sicolGEUyalXSsn2DkW8zdc8KDzjduIx-AomGKumfi26CMdGfV4U2VrY9s1RnohFA990RWBR_PSQgbkw4',
    category: 'Popular'
  },
  {
    id: 'm4',
    name: 'Hand-Cut Fries',
    description: 'Sea salt seasoned, served with house ketchup.',
    price: 4.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB79H_WhcAOouHudv5-f_eVaEGCA8Syg4p48r_ZbGgSkGIPh2eLI5Lfepqke8yqfL4aZxO9CPIgrXNGB9Qp0S1_aIKxdVHbjw-4i6AURCVnAEkm-uFkM_7Awb1ezr2LxYYS0JxxAhzJRoGaWVJD7xL9mNXSp2nU01joyD9crg9JS2P03kZbE4XzHP7YX6dyvb-gGxyJ9TIEgxWpyh-KpdpJoyVVcSX4rNm-Ki8tK-DrZXBHzbWNX70Hp9G-1tEWDNkmB0iIC93tPgc',
    category: 'Sides'
  }
];
