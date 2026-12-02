<script lang="ts">
	import type { Book } from '$lib/data/books';
	import BookCard from '$lib/components/book-card.svelte';
	import { ArrowRight, ShieldCheck, ArrowLeftRight, Sparkles } from '@lucide/svelte';

	let { data }: { data: { books: Book[] } } = $props();

	const formatPrice = (price: number) =>
		new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);

	const products = $derived(data.books.slice(0, 10));
	const heroCovers = $derived(data.books.slice(0, 3).map((b) => b.cover));

	const sellers = $derived.by(() => {
		const map = new Map<string, { name: string; city: string; covers: string[] }>();
		for (const b of data.books) {
			const entry = map.get(b.seller) ?? { name: b.seller, city: b.city, covers: [] };
			if (entry.covers.length < 3) entry.covers.push(b.cover);
			map.set(b.seller, entry);
		}
		return [...map.values()].slice(0, 10);
	});

	const collections = $derived([
		{ label: 'Sastra klasik', cover: data.books[3]?.cover ?? data.books[0]?.cover },
		{ label: 'Bacaan ringan', cover: data.books[4]?.cover ?? data.books[0]?.cover },
		{ label: 'Nonfiksi pilihan', cover: data.books[5]?.cover ?? data.books[0]?.cover }
	]);

	const reviews = [
		['miladk', 'Pembeli', '5 jam yang lalu', 'BUKUNYA MULUS SESUAI FOTOO, PACKING RAPI BANGETTT.'],
		['EliteJunior', 'Pembeli', '6 jam yang lalu', 'Barangnya sesuai pesanan, penjualnya juga fast respon'],
		['Fatih7993', 'Pembeli', '3 jam yang lalu', 'MANTAPP JOS GANDOS BUKAN RATING BOT, PENJUAL AMANAHH'],
		['anon7028', 'Pembeli', '6 jam yang lalu', 'packing bagus wangi, bukunya mulus sesuai deskripsi'],
		['Mutammimah', 'Pembeli', '5 jam yang lalu', 'BUKUNYA BAGUS BANGET, REALPICT DAN WANGI'],
		['Teguh5659', 'Pembeli', '6 jam yang lalu', 'Penjualnya jujur dan baik, pesanan allhamdulilah sesuai'],
		['RENSA', 'Pembeli', '4 jam yang lalu', 'waah the best sih, bukunya luarbiasa bagusssss'],
		['Shafira5222', 'Pembeli', '8 jam yang lalu', 'buku sesuai gambar dan pengiriman cepat. thank you ya, kak']
	] as const;
</script>

<svelte:head>
	<title>Tukarbuku — Jual dan barter buku bekas</title>
	<meta
		name="description"
		content="Marketplace buku bekas komunitas: beli novel dan nonfiksi second, atau barter dengan koleksimu. COD di sekitarmu, tanpa biaya listing."
	/>
	<meta
		property="og:description"
		content="Marketplace buku bekas komunitas: beli novel dan nonfiksi second, atau barter dengan koleksimu. COD di sekitarmu, tanpa biaya listing."
	/>
	{#if data.books[0]?.cover}
		<meta property="og:image" content={data.books[0].cover} />
	{/if}
</svelte:head>

<main class="flex-1">
	<!-- Hero -->
	<section class="isolate w-full" aria-label="Promo utama">
		<div class="hero-surface relative overflow-hidden">
			<div class="hero-grain pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"></div>

			<div class="relative mx-auto grid w-full max-w-7xl items-center gap-x-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.05fr),minmax(0,1fr)] lg:py-16">
				<div class="flex flex-col items-center gap-y-5 pb-2 pt-8 sm:pt-12 lg:items-start lg:gap-y-6 lg:py-0">
					<nav class="-mb-1 inline-flex rounded-full bg-white/[0.06] p-1 ring-1 ring-white/10">
						<a href="/koleksi?type=JUAL" class="rounded-full bg-white px-5 py-2 text-sm font-medium text-gray-900 shadow-sm sm:px-6">Beli</a>
						<a href="/koleksi?type=BARTER" class="rounded-full px-5 py-2 text-sm font-medium text-gray-400 transition-colors hover:text-white sm:px-6">Barter</a>
					</nav>

					<h1 class="max-w-xl text-center font-display text-[22px] font-bold leading-[1.2] tracking-tight text-white sm:text-[32px] sm:leading-[1.18] lg:max-w-none lg:text-left lg:text-[30px] lg:leading-[1.15] xl:text-[34px]">
						<span class="block sm:whitespace-nowrap">Beli buku bekas,</span>
						<span class="block sm:whitespace-nowrap">Bacaan? Justru berkelas.</span>
					</h1>

					<p class="-mt-2 max-w-md text-center text-base leading-relaxed text-gray-400 sm:block lg:-mt-3 lg:text-left">
						Berburu hidden gem literasi, bukan buku pasaran.
					</p>

					<a
						href="/koleksi"
						class="inline-flex items-center justify-center gap-x-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-lg shadow-black/40 transition-all hover:bg-gray-100 active:scale-95 sm:text-base"
					>
						Belanja sekarang <ArrowRight class="size-4" />
					</a>

					<ul class="mt-1 grid w-full max-w-md grid-cols-3 gap-3 lg:max-w-lg">
						<li class="flex flex-col items-center gap-y-3 rounded-2xl bg-white/[0.05] p-3.5 text-center sm:items-start sm:text-left">
							<div class="flex flex-col gap-y-0.5">
								<span class="whitespace-nowrap text-xs font-semibold text-white sm:text-sm">1 juta+ buku</span>
								<span class="text-[11px] leading-snug text-gray-400 sm:text-[13px]">Siap dijelajahi</span>
							</div>
						</li>
						<li class="flex flex-col items-center gap-y-3 rounded-2xl bg-white/[0.05] p-3.5 text-center sm:items-start sm:text-left">
							<div class="flex flex-col gap-y-0.5">
								<span class="whitespace-nowrap text-xs font-semibold text-white sm:text-sm">Belanja aman</span>
								<span class="text-[11px] leading-snug text-gray-400 underline decoration-gray-600 underline-offset-2 sm:text-[13px]">Garansi Tukarbuku</span>
							</div>
						</li>
						<li class="flex flex-col items-center gap-y-3 rounded-2xl bg-white/[0.05] p-3.5 text-center sm:items-start sm:text-left">
							<div class="flex flex-col gap-y-0.5">
								<span class="whitespace-nowrap text-xs font-semibold text-white sm:text-sm">Bisa barter</span>
								<span class="text-[11px] leading-snug text-gray-400 underline decoration-gray-600 underline-offset-2 sm:text-[13px]">Tanpa uang</span>
							</div>
						</li>
					</ul>
				</div>

				<!-- Stacked product collage -->
				<div class="relative mx-auto mb-10 mt-8 aspect-[16/10] w-full max-w-[22rem] sm:aspect-[3/2] sm:max-w-[28rem] lg:mb-0 lg:mt-0 lg:max-w-[32rem] xl:max-w-[36rem]">
					{#if heroCovers[0]}
						<div class="absolute left-[6%] top-1/2 z-10 w-[40%] -translate-y-1/2 -rotate-6">
							<div class="relative overflow-hidden rounded-2xl bg-neutral-900 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.45)] ring-1 ring-white/10">
								<img src={heroCovers[0]} alt="" aria-hidden="true" class="aspect-[4/5] w-full object-cover" />
							</div>
							{#if data.books[0]?.price}
								<span class="absolute -left-[10%] top-[6%] hidden -rotate-6 items-baseline gap-x-1.5 whitespace-nowrap rounded-full bg-white/95 px-2.5 py-1 shadow-lg ring-1 ring-black/5 sm:inline-flex">
									<span class="text-[10px] font-semibold text-gray-900 sm:text-xs">{formatPrice(data.books[0].price)}</span>
									<span class="text-[9px] text-gray-400 line-through sm:text-[11px]">{formatPrice(Math.round(data.books[0].price * 1.3))}</span>
								</span>
							{/if}
						</div>
					{/if}

					{#if heroCovers[1]}
						<div class="absolute left-1/2 top-1/2 z-20 w-[42%] -translate-x-1/2 -translate-y-1/2">
							<div class="relative overflow-hidden rounded-2xl bg-neutral-900 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.45)] ring-1 ring-white/10">
								<img src={heroCovers[1]} alt="" aria-hidden="true" class="aspect-[4/5] w-full object-cover" />
								<span class="absolute bottom-2 right-2 inline-flex items-center gap-x-1.5 rounded-full bg-white/90 py-1 pl-1 pr-2.5 text-[10px] font-medium text-gray-900 shadow-sm backdrop-blur sm:bottom-3 sm:right-3 sm:text-xs">
									<span class="grid size-4 shrink-0 place-items-center rounded-full bg-green-600 sm:size-5">
										<ArrowLeftRight class="size-2.5 text-white sm:size-3" />
									</span>
									Bisa barter
								</span>
							</div>
						</div>
					{/if}

					{#if heroCovers[2]}
						<div class="absolute right-[6%] top-1/2 z-10 w-[40%] -translate-y-1/2 rotate-6">
							<div class="relative overflow-hidden rounded-2xl bg-neutral-900 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.45)] ring-1 ring-white/10">
								<img src={heroCovers[2]} alt="" aria-hidden="true" class="aspect-[4/5] w-full object-cover" />
							</div>
						</div>
					{/if}

					{#if !heroCovers.length}
						<div class="absolute inset-6 rounded-2xl bg-white/[0.04] ring-1 ring-white/10"></div>
					{/if}
				</div>
			</div>
		</div>
	</section>

	<div class="h-8 w-full md:h-14"></div>

	<div class="flex flex-col gap-y-6 md:gap-y-16">
		<!-- Product grid -->
		<section id="terlaris" class="mx-auto w-full max-w-7xl px-4 sm:px-6" aria-label="Buku pilihan">
			{#if products.length}
				<ul class="grid grid-cols-2 gap-3 text-lg md:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
					{#each products as book (book.id)}
						<li>
							<BookCard {book} {formatPrice} variant="grid" compact />
						</li>
					{/each}
				</ul>
			{:else}
				<p class="py-10 text-center text-sm text-muted-foreground">Belum ada buku. Jadilah yang pertama memasang listing.</p>
			{/if}
			<div class="mb-6 mt-8 flex justify-center">
				<a href="/koleksi" class="inline-flex items-center justify-center rounded-xl border border-border bg-card px-6 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-muted active:scale-95">
					Lihat lebih banyak
				</a>
			</div>
		</section>

		<!-- Seller recommendations -->
		{#if sellers.length}
			<section class="mx-auto mb-4 w-full max-w-7xl px-4 sm:px-6 md:mb-0" aria-label="Rekomendasi penjual">
				<div class="mb-2 flex items-center md:mb-4">
					<h2 class="font-display text-lg font-bold tracking-tight text-foreground md:text-2xl">Rekomendasi penjual</h2>
				</div>
				<div class="no-scrollbar -mx-4 snap-x snap-mandatory overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
					<div class="flex space-x-2.5 pb-2 md:space-x-4">
						{#each sellers as seller (seller.name)}
							<a href="/koleksi" class="group flex-shrink-0 snap-start">
								<div class="relative aspect-video w-56 overflow-hidden rounded-lg bg-muted md:w-80">
									<div class="flex h-full gap-x-[3px]">
										<div class="flex flex-1 flex-col gap-y-[3px] overflow-hidden">
											<div class="relative h-1/2 overflow-hidden bg-muted">
												{#if seller.covers[0]}<img src={seller.covers[0]} alt="" aria-hidden="true" class="h-full w-full object-cover" />{/if}
											</div>
											<div class="relative h-1/2 overflow-hidden bg-muted">
												{#if seller.covers[1]}<img src={seller.covers[1]} alt="" aria-hidden="true" class="h-full w-full object-cover" />{/if}
											</div>
										</div>
										<div class="relative flex-1 overflow-hidden bg-muted">
											{#if seller.covers[2]}<img src={seller.covers[2]} alt="" aria-hidden="true" class="h-full w-full object-cover" />{/if}
										</div>
									</div>
									<div class="absolute inset-0 bg-gradient-to-b from-black/5 to-black/15"></div>
								</div>
								<div class="relative -mt-6 flex flex-col items-center">
									<div class="mb-2 grid size-[54px] place-items-center rounded-full border-[3px] border-card bg-secondary font-display text-base font-bold text-secondary-foreground ring-1 ring-black/[0.08]">
										{seller.name.slice(0, 1).toUpperCase()}
									</div>
									<span class="mb-1 max-w-[12rem] truncate text-sm font-medium text-foreground">{seller.name}</span>
									<span class="text-xs text-muted-foreground">{seller.city}</span>
								</div>
							</a>
						{/each}
					</div>
				</div>
			</section>
		{/if}

		<!-- Collections -->
		<section id="baru" class="mx-auto mb-6 w-full max-w-7xl px-4 sm:px-6 md:mb-0" aria-label="Koleksi pilihan">
			<div class="mb-2 flex items-center justify-between md:mb-4">
				<a href="/koleksi" class="group inline-flex items-center gap-x-2">
					<h2 class="font-display text-lg font-bold tracking-tight text-foreground group-hover:underline md:text-2xl">Koleksi pilihan</h2>
					<span class="grid size-5 place-items-center rounded-full bg-muted md:size-6"><ArrowRight class="size-3.5" /></span>
				</a>
			</div>
			<ul class="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:px-0">
				{#each collections as c}
					<li class="flex-none snap-start md:block">
						<a href="/koleksi" class="group inline-block aspect-video h-full w-56 md:w-full">
							<img src={c.cover} alt={c.label} class="aspect-video w-full rounded-lg border border-black/5 bg-muted object-cover transition-opacity group-hover:opacity-90" />
							<div class="mx-2 mt-3 truncate text-center text-sm font-semibold lg:text-base">{c.label}</div>
						</a>
					</li>
				{/each}
			</ul>
		</section>

		<!-- Reviews -->
		<section class="relative mx-auto w-full bg-card pb-16 pt-4 md:pb-24" aria-label="Ulasan komunitas">
			<div class="mx-auto flex w-full max-w-7xl flex-col gap-y-5 px-4 sm:px-6">
				<div class="mb-1 flex flex-col items-center text-center md:mb-3">
					<h2 class="font-display text-lg font-bold tracking-tight text-foreground md:text-2xl">Aman dan terlindungi</h2>
					<p class="mt-1.5 max-w-md text-sm text-muted-foreground sm:mt-2 md:text-base">
						Komunitas jual beli aman dan seru, tempat pembeli dan penjual berbagi review asli yang terverifikasi.
					</p>
				</div>

				<div class="review-fade no-scrollbar -mx-4 snap-x snap-mandatory overflow-x-auto px-4 sm:-mx-6 sm:max-h-[680px] sm:overflow-hidden sm:px-6 lg:mx-0 lg:max-h-[560px] lg:w-full lg:px-0">
					<ul class="flex w-full gap-4 sm:block sm:columns-2 sm:gap-6 sm:space-y-6 lg:columns-3">
						{#each reviews as [name, role, when, text]}
							<li class="w-[65vw] flex-none snap-start sm:w-auto">
								<figure class="flex h-full w-full min-w-0 flex-col gap-y-3 rounded-2xl border border-border p-4 md:p-5">
									<div class="flex min-w-0 items-center gap-x-2.5">
										<div class="grid size-10 shrink-0 place-items-center rounded-full bg-secondary font-semibold text-secondary-foreground ring-1 ring-black/[0.08]">
											{name.slice(0, 1).toUpperCase()}
										</div>
										<div class="flex min-w-0 flex-col">
											<span class="truncate text-sm text-foreground md:text-base">{name}</span>
											<span class="truncate text-xs text-muted-foreground md:text-sm">{role}</span>
										</div>
									</div>
									<div class="flex items-center gap-x-1 text-xs text-muted-foreground md:text-sm">
										<time class="truncate">{when}</time>
									</div>
									<blockquote class="flex-1 text-sm text-foreground md:text-base">
										<p class="break-words">{text}</p>
									</blockquote>
								</figure>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</section>

		<!-- About -->
		<section class="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 md:-mt-4 md:pb-24" aria-label="Tentang Tukarbuku">
			<div class="mx-auto flex max-w-xl flex-col items-center text-center md:max-w-2xl">
				<div class="mb-6 grid size-16 place-items-center rounded-2xl bg-primary font-display text-xl font-bold text-primary-foreground shadow-lg shadow-primary/20">
					TB
				</div>
				<h2 class="max-w-sm text-balance font-display text-2xl font-bold leading-tight tracking-tight text-foreground md:max-w-md md:text-3xl">
					Rak buku online, dari lemari ke lemari
				</h2>
				<div class="mt-5 flex flex-col gap-y-3 text-pretty text-[15px] leading-relaxed text-muted-foreground md:text-base md:leading-relaxed">
					<p>
						Tukarbuku adalah marketplace untuk jual beli dan barter buku bekas, vintage, dan preloved di Indonesia. Cari hidden gem dari penjual se-Indonesia dan nego langsung.
					</p>
					<p>
						Rak udah penuh? Buku yang nggak kepakai bisa kamu
						<a href="/dashboard/buku-baru" class="font-medium text-foreground underline decoration-muted-foreground underline-offset-[3px] hover:decoration-foreground">jual di Tukarbuku</a>,
						gratis pasang. Buku yang dipakai lagi nggak berakhir di tempat sampah.
					</p>
				</div>
				<ul class="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm font-medium text-foreground">
					<li class="before:mr-3 before:text-muted-foreground before:content-['·'] first:before:content-none">Bisa nego</li>
					<li class="before:mr-3 before:text-muted-foreground before:content-['·'] first:before:content-none">Barter aman</li>
					<li class="before:mr-3 before:text-muted-foreground before:content-['·'] first:before:content-none">Gratis pasang</li>
				</ul>
			</div>
		</section>

		<!-- CTA band -->
		<section class="relative flex h-80 w-full items-center justify-center overflow-hidden bg-black px-4 sm:px-6" id="penawaran-emas">
			<div class="hero-surface absolute inset-0 opacity-90"></div>
			<div class="relative z-10 grid max-w-2xl justify-items-center gap-y-6 py-10 text-center text-white">
				<div class="text-center font-display text-2xl font-semibold drop-shadow [text-wrap:balance] sm:text-4xl">
					Mulai dari satu buku, sampai rak baru.
				</div>
				<div class="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
					<a href="/koleksi" class="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition-transform active:scale-95">
						<Sparkles class="size-4" /> Jelajahi koleksi
					</a>
					<a href="/dashboard/buku-baru" class="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition-transform hover:bg-white/15 active:scale-95">
						<ShieldCheck class="size-4" /> Jual bukumu
					</a>
				</div>
			</div>
		</section>
	</div>
</main>
