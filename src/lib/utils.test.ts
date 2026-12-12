import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMapEmbedUrl,
  buildRestaurantJsonLd,
  buildWhatsAppUrl,
  formatEnquiryMessage,
  formatInrPrice,
  getPopularItems,
  resolveDataEndpoint,
  resolveImageUrl,
  safeUrl,
  validateEnquiry,
} from './utils';
import type { MenuCategory, SiteData } from '../types';

test('resolveDataEndpoint falls back for empty or YOUR-SLUG and accepts real localhost URLs', () => {
  assert.equal(resolveDataEndpoint(''), '/data/site.json');
  assert.equal(
    resolveDataEndpoint('http://localhost:5000/api/public/YOUR-SLUG/site'),
    '/data/site.json',
  );
  assert.equal(
    resolveDataEndpoint('http://localhost:5000/api/public/cafe-hom-17/site'),
    'http://localhost:5000/api/public/cafe-hom-17/site',
  );
});

test('safeUrl allows http and https and rejects unsafe protocols', () => {
  assert.equal(safeUrl('https://swiggy.com/cafe'), 'https://swiggy.com/cafe');
  assert.equal(safeUrl('http://example.com'), 'http://example.com/');
  assert.equal(safeUrl('javascript:alert(1)'), '#');
  assert.equal(safeUrl('data:text/html,hi'), '#');
  assert.equal(safeUrl(''), '#');
  assert.equal(safeUrl(null), '#');
});

test('resolveImageUrl prefixes /uploads/ with API origin and preserves https URLs', () => {
  assert.equal(
    resolveImageUrl('/uploads/burger.jpg', 'http://localhost:5000/api/public/cafe-hom-17/site'),
    'http://localhost:5000/uploads/burger.jpg',
  );
  assert.equal(
    resolveImageUrl('/uploads/burger.jpg', 'https://api.tapsystem.in/api/public/hom17/site'),
    'https://api.tapsystem.in/uploads/burger.jpg',
  );
  assert.equal(
    resolveImageUrl('https://images.unsplash.com/photo-1?w=800', 'https://api.tapsystem.in/site'),
    'https://images.unsplash.com/photo-1?w=800',
  );
  assert.equal(resolveImageUrl('/assets/aistudio/logo.png', ''), '/assets/aistudio/logo.png');
  assert.equal(resolveImageUrl('', 'https://api.tapsystem.in/site'), null);
  assert.equal(resolveImageUrl(null, 'https://api.tapsystem.in/site'), null);
  assert.equal(resolveImageUrl('javascript:void(0)', 'https://api.tapsystem.in/site'), null);
});

test('formatInrPrice parses decimal strings and formats in en-IN INR without decimals', () => {
  assert.equal(formatInrPrice('149.00'), '₹149');
  assert.equal(formatInrPrice('99.50'), '₹100');
  assert.equal(formatInrPrice('1250.00'), '₹1,250');
  assert.equal(formatInrPrice('invalid'), '');
});

test('getPopularItems returns only isPopular items deduplicated by id', () => {
  const categories: MenuCategory[] = [
    {
      id: 'burgers',
      name: 'Burgers',
      description: null,
      imageUrl: null,
      items: [
        { id: '1', name: 'Classic Burger', description: null, price: '99.00', imageUrl: null, isPopular: true, isNew: false },
        { id: '2', name: 'Aloo Tikki', description: null, price: '69.00', imageUrl: null, isPopular: false, isNew: false },
      ],
    },
    {
      id: 'pizzas',
      name: 'Pizzas',
      description: null,
      imageUrl: null,
      items: [
        { id: '3', name: 'Margherita', description: null, price: '159.00', imageUrl: null, isPopular: true, isNew: true },
        { id: '1', name: 'Classic Burger', description: null, price: '99.00', imageUrl: null, isPopular: true, isNew: false },
      ],
    },
  ];

  const popular = getPopularItems(categories);
  assert.equal(popular.length, 2);
  assert.deepEqual(popular.map((i) => i.id), ['1', '3']);
});

test('buildMapEmbedUrl encodes café name and address into Google Maps embed URL', () => {
  const url = buildMapEmbedUrl('Mota Bazaar, Anand', 'Cafe HOM’17');
  assert.ok(url.startsWith('https://www.google.com/maps?q='));
  assert.ok(url.endsWith('&output=embed'));
  assert.ok(url.includes('Mota%20Bazaar'));
});

test('buildWhatsAppUrl constructs wa.me URL with encoded text', () => {
  const withPhone = buildWhatsAppUrl('+91 98765 43210', 'Hello table for 4');
  assert.equal(withPhone, 'https://wa.me/919876543210?text=Hello%20table%20for%204');

  const fromUrl = buildWhatsAppUrl('https://wa.me/919876543210', 'Hi');
  assert.equal(fromUrl, 'https://wa.me/919876543210?text=Hi');

  const withoutPhone = buildWhatsAppUrl('', 'Hi there');
  assert.equal(withoutPhone, 'https://wa.me/?text=Hi%20there');
});

test('validateEnquiry enforces required name, min date, guests 1-12, and note <= 300', () => {
  const bad = validateEnquiry(
    { name: '   ', date: '2026-12-10', time: '19:00', guests: '15', note: 'a'.repeat(301) },
    '2026-12-12',
  );
  assert.ok(bad.name);
  assert.ok(bad.date);
  assert.ok(bad.guests);
  assert.ok(bad.note);

  const ok = validateEnquiry(
    { name: 'Dev Patel', date: '2026-12-12', time: '20:00', guests: '4', note: 'Corner table please.' },
    '2026-12-12',
  );
  assert.deepEqual(ok, {});
});

test('formatEnquiryMessage and buildRestaurantJsonLd generate structured output', () => {
  const msg = formatEnquiryMessage(
    { name: 'Dev', date: '2026-12-15', time: '18:30', guests: '3', note: 'Birthday' },
    'Cafe HOM’17',
  );
  assert.ok(msg.includes('Name: Dev'));
  assert.ok(msg.includes('Guests: 3'));
  assert.ok(msg.includes('Note: Birthday'));

  const sample: SiteData = {
    cafe: {
      name: 'Cafe HOM’17',
      tagline: 'Good food, good company.',
      intro: 'Fast-food café in Anand.',
      about: 'About text',
      logoUrl: null,
      heroImage: null,
      address: 'Mota Bazaar, Vallabh Vidyanagar, Anand, Gujarat 388120',
      hours: 'Mon–Sun, 8:00 AM – 12:00 AM',
      phone: '',
      rating: 3.9,
      ratingCount: 13,
      currency: 'INR',
    },
    links: {
      order: { label: 'Order now', url: 'https://www.swiggy.com' },
      platforms: [{ label: 'Order on Swiggy', url: 'https://www.swiggy.com' }],
      whatsapp: '',
      instagram: '',
      directions: 'https://maps.google.com',
      reviews: 'https://maps.google.com',
    },
    features: [],
    reviews: [],
    categories: [],
  };

  const ld = buildRestaurantJsonLd(sample, 'https://images.unsplash.com/photo-1', 'https://hom17.example');
  assert.equal(ld.name, 'Cafe HOM’17');
  assert.equal((ld.aggregateRating as { ratingValue: number }).ratingValue, 3.9);
  assert.equal((ld.aggregateRating as { ratingCount: number }).ratingCount, 13);
});
