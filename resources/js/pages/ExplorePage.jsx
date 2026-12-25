import React, { useEffect, useMemo, useState } from 'react';
import { Search, Plus, Check, SlidersHorizontal } from 'lucide-react';
import { useSavora } from '../context/SavoraContext';

export default function ExplorePage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('popular');
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart, addedDishId } = useSavora();

    useEffect(() => {
        fetch('/api/categories')
            .then((res) => res.json())
            .then((data) => setCategories(data))
            .catch(() => setCategories([]));
    }, []);

    useEffect(() => {
        setLoading(true);
        const url =
            selectedCategory === 'all'
                ? '/api/products'
                : `/api/products?category=${selectedCategory}`;
        fetch(url)
            .then((res) => res.json())
            .then((data) => setProducts(Array.isArray(data) ? data : []))
            .catch(() => setProducts([]))
            .finally(() => setLoading(false));
    }, [selectedCategory]);

    const filteredDishes = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        const items = products.filter((dish) => {
            const matchesQuery =
                !query ||
                dish.name.toLowerCase().includes(query) ||
                (dish.description || '').toLowerCase().includes(query);
            return matchesQuery;
        });

        if (sortBy === 'price-asc') {
            return [...items].sort((a, b) => a.price - b.price);
        }
        if (sortBy === 'price-desc') {
            return [...items].sort((a, b) => b.price - a.price);
        }
        return items;
    }, [products, searchQuery, sortBy]);

    return (
        <div className="bg-white">
            {/* Page Header */}
            <section className="relative bg-cover bg-center bg-no-repeat border-b border-[#EEEEEE] min-h-[420px]" style={{ backgroundImage: "url('/assets/restorant/savora-restorant.png')" }}>
                <div className="relative z-10 max-w-[1240px] mx-auto px-6 py-12 lg:py-16">
                    <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#F36B16] mb-2">
                        Jelajahi Menu
                    </span>
                    <h1 className="text-[32px] sm:text-[42px] font-extrabold text-white tracking-tight">
                        Temukan Makanan Lezat
                    </h1>
                    <p className="mt-2 text-[16px] text-white/80 max-w-[540px]">
                        Jelajahi hidangan pilihan dari dapur mitra kami, filter berdasarkan kategori, dan tambahkan favorit Anda langsung ke keranjang.
                    </p>

                    {/* Search & Sort Controls */}
                    <div className="mt-8 flex flex-col md:flex-row items-stretch md:items-center gap-3.5">
                        <div className="relative flex-1">
                            <Search className="w-4 h-4 text-[#777777] absolute left-4 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari hidangan atau restoran (mis. Burger, Pasta, Sushi)..."
                                className="w-full h-12 pl-11 pr-4 rounded-xl bg-white border border-[#EEEEEE] text-[14px] text-[#202020] placeholder:text-[#777777] focus:outline-none focus:border-[#F36B16]"
                            />
                        </div>

                        <div className="flex items-center gap-2.5">
                            <div className="inline-flex items-center gap-2 px-3.5 h-12 rounded-xl bg-white border border-[#EEEEEE] text-[14px] text-[#202020]">
                                <SlidersHorizontal className="w-4 h-4 text-[#F36B16]" />
                                <label htmlFor="explore-sort" className="text-[#777777] text-[13px] font-medium">
                                    Urutkan:
                                </label>
                                <select
                                    id="explore-sort"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="bg-transparent font-semibold text-[#202020] focus:outline-none cursor-pointer"
                                >
                                    <option value="popular">Populer</option>
                                    <option value="rating">Rating Tertinggi</option>
                                    <option value="price-asc">Harga: Rendah ke Tinggi</option>
                                    <option value="price-desc">Harga: Tinggi ke Rendah</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Filter Pills & Listings */}
            <section className="max-w-[1240px] mx-auto px-6 py-12">
                <div className="flex flex-wrap items-center justify-center gap-2.5 pb-3 mb-8">
                    <button
                        type="button"
                        onClick={() => setSelectedCategory('all')}
                        className={`px-4 py-2 rounded-full text-[13px] font-semibold shrink-0 transition-colors cursor-pointer ${
                            selectedCategory === 'all'
                                ? 'bg-[#F36B16] text-white'
                                : 'bg-[#FFF7EF] text-[#202020] border border-[#EEEEEE] hover:border-[#FF914D]'
                        }`}
                    >
                        Semua Kategori
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat.slug}
                            type="button"
                            onClick={() => setSelectedCategory(cat.slug)}
                            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-semibold shrink-0 transition-colors cursor-pointer ${
                                selectedCategory === cat.slug
                                    ? 'bg-[#F36B16] text-white'
                                    : 'bg-white text-[#202020] border border-[#EEEEEE] hover:bg-[#FFF7EF]'
                            }`}
                        >
                            <img
                                src={cat.image}
                                alt={cat.name}
                                className="w-6 h-6 rounded-full object-cover"
                            />
                            <span>{cat.name}</span>
                        </button>
                    ))}
                </div>

                {/* Header */}
                <div className="flex flex-col items-center text-center gap-1 mb-9 mt-20">
                    <h2 className="text-[28px] sm:text-[32px] font-bold text-[#202020] tracking-tight">
                        Daftar Makanan Populer
                    </h2>
                    <p className="text-[15px] font-bold text-[#202020]">
                        Makanan lezat pilihan untuk Anda.{' '}
                        <span className="font-medium text-[#F36B16]">
                            {filteredDishes.length} {filteredDishes.length === 1 ? 'hidangan' : 'hidangan'} ditemukan
                        </span>
                    </p>
                </div>

                {loading ? (
                    <div className="py-12 text-center text-[#777777]">Memuat menu...</div>
                ) : filteredDishes.length === 0 ? (
                    <div className="rounded-2xl border border-[#EEEEEE] bg-[#FFF7EF]/50 p-12 text-center">
                        <p className="text-[16px] font-bold text-[#202020]">Tidak ada hidangan yang cocok dengan filter</p>
                        <p className="mt-1 text-[14px] text-[#777777]">
                            Coba hapus pencarian atau pilih kategori lain.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setSearchQuery('');
                                setSelectedCategory('all');
                            }}
                            className="mt-4 px-5 py-2.5 rounded-xl bg-[#F36B16] text-white text-[14px] font-semibold cursor-pointer"
                        >
                            Reset Filter
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                        {filteredDishes.map((dish) => {
                            const isJustDitambahkan = addedDishId === dish.id;
                            return (
                                <article
                                    key={dish.id}
                                    className="group bg-white rounded-[16px] border border-[#EEEEEE] overflow-hidden transition-all duration-200 hover:shadow-[0_12px_30px_rgba(32,32,32,0.06)] hover:border-[#FF914D]/40 flex flex-col"
                                >
                                    <div className="relative aspect-[4/3] overflow-hidden bg-[#FFF7EF]">
                                        <img
                                            src={dish.image}
                                            alt={dish.name}
                                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                        />
                                    </div>

                                    <div className="p-4 flex flex-col flex-1 justify-between">
                                        <div>
                                            <h3 className="text-[16px] font-bold text-[#202020] leading-snug line-clamp-2 min-h-[2.5rem]">
                                                {dish.name}
                                            </h3>
                                            <p className="mt-1 text-[13px] text-[#777777] line-clamp-2">
                                                {dish.description}
                                            </p>
                                        </div>

                                        <div className="mt-5 flex items-center justify-between gap-3">
                                            <span className="text-[18px] font-extrabold text-[#202020] whitespace-nowrap">
                                                Rp {Number(dish.price).toLocaleString('id-ID')}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => addToCart(dish)}
                                                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-[13px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                                                    isJustDitambahkan
                                                        ? 'bg-[#202020] text-white'
                                                        : 'bg-[#F36B16] hover:bg-[#DF5D0C] text-white shadow-xs'
                                                }`}
                                            >
                                                {isJustDitambahkan ? (
                                                    <>
                                                        <Check className="w-4 h-4 shrink-0" />
                                                        <span>Ditambahkan</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Plus className="w-4 h-4 shrink-0" />
                                                        <span>Tambah</span>
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
}
