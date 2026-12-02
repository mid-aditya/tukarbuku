<script lang="ts">
	import '../app.css';
	import { browser } from '$app/environment';
	import { goto } from '$app/navigation';
	import { favorites } from '$lib/stores/favorites.svelte';
	import type { LayoutData } from './$types';
	import type { Snippet } from 'svelte';
	import SiteNavDrawer from '$lib/components/layout/site-nav-drawer.svelte';
	import ThemeToggle from '$lib/components/ui/theme-toggle.svelte';
	import { Search, Menu, User, Heart, MessagesSquare } from '@lucide/svelte';

	let { children, data }: { children: Snippet; data: LayoutData } = $props();

	let search = $state('');
	let menuOpen = $state(false);

	$effect(() => {
		if (!browser) return;
		if (data.session?.user) favorites.load();
		else favorites.reset();
	});

	function submitSearch() {
		const q = search.trim();
		goto(q ? `/koleksi?q=${encodeURIComponent(q)}` : '/koleksi');
	}

	const categories = [
		{ href: '/koleksi', label: 'Semua buku' },
		{ href: '/koleksi?type=JUAL', label: 'Dijual' },
		{ href: '/koleksi?type=BARTER', label: 'Barter' },
		{ href: '/koleksi?kondisi=Baru', label: 'Kondisi baru' },
		{ href: '/koleksi?kondisi=Baik', label: 'Kondisi baik' },
		{ href: '/cara-kerja', label: 'Cara kerja' }
	];
</script>

<svelte:head>
	<meta property="og:site_name" content="Tukarbuku" />
</svelte:head>

<a
	href="#konten-utama"
	class="sr-only z-[100] rounded-lg bg-card px-4 py-3 font-semibold text-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:ring-2 focus:ring-primary"
>
	Langsung ke konten utama
</a>

<header class="sticky top-0 z-40 border-b border-border bg-header">
	<div class="relative mx-auto flex h-[52px] w-full max-w-7xl items-center px-4 sm:px-6 md:h-[68px]">
		<div class="flex w-full items-center justify-between gap-x-3 md:justify-start">
			<div class="flex shrink-0 items-center gap-x-1 lg:w-0">
				<button
					type="button"
					class="-ml-1.5 grid size-10 place-items-center rounded-lg text-foreground transition-colors hover:bg-muted active:scale-95 md:hidden"
					aria-label="Buka menu"
					aria-expanded={menuOpen}
					onclick={() => (menuOpen = true)}
				>
					<Menu class="size-5" />
				</button>

				<a href="/" class="flex items-center gap-2" aria-label="Tukarbuku beranda">
					<span class="grid size-8 place-items-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground">TB</span>
					<span class="hidden font-display text-lg font-bold tracking-tight text-foreground sm:block">Tukarbuku</span>
				</a>
			</div>

			<div class="mx-2 hidden w-full max-w-lg md:block">
				<form
					onsubmit={(e) => {
						e.preventDefault();
						submitSearch();
					}}
					class="group relative flex h-10 items-center rounded-xl border border-transparent bg-muted pl-[17px] pr-1.5 transition-colors focus-within:border-border focus-within:bg-card hover:bg-muted/80 focus-within:hover:bg-card"
					role="search"
				>
					<Search class="size-4 shrink-0 text-muted-foreground" />
					<div class="relative ml-2.5 h-full min-w-0 flex-1">
						<input
							bind:value={search}
							type="search"
							placeholder="Cari judul, penulis, kategori"
							aria-label="Cari buku"
							class="h-full w-full border-0 bg-transparent p-0 text-base text-foreground outline-none placeholder:text-muted-foreground focus:ring-0"
						/>
					</div>
				</form>
			</div>

			<nav class="flex items-center justify-end gap-x-0.5 md:flex-1">
				<span class="hidden sm:inline-flex"><ThemeToggle /></span>
				<a href="/login" class="hidden h-9 items-center whitespace-nowrap rounded-xl px-4 text-sm font-semibold text-foreground transition-colors hover:underline md:flex md:text-base">
					Masuk
				</a>
				<a href="/login" class="ml-1.5 hidden h-10 items-center whitespace-nowrap rounded-xl bg-foreground px-5 text-[15px] font-semibold tracking-tight text-background shadow-sm transition-all hover:opacity-90 active:scale-[0.97] md:flex">
					Daftar
				</a>
				<a href="/dashboard/pesanku" class="grid size-10 place-items-center rounded-lg text-foreground transition-colors hover:bg-muted" aria-label="Pesan">
					<MessagesSquare class="size-5" />
				</a>
				<a href="/favorit" class="hidden size-10 place-items-center rounded-lg text-foreground transition-colors hover:bg-muted sm:grid" aria-label="Favorit">
					<Heart class="size-5" />
				</a>
				<a href="/login" class="grid size-10 place-items-center rounded-lg text-foreground transition-colors hover:bg-muted md:hidden" aria-label="Akun">
					<User class="size-5" />
				</a>
			</nav>
		</div>
	</div>

	<div class="bg-header px-3 pb-3 md:hidden">
		<form
			onsubmit={(e) => {
				e.preventDefault();
				submitSearch();
			}}
			class="flex h-10 items-center gap-x-2 rounded-xl border border-transparent bg-muted pl-3 pr-1 transition-colors focus-within:border-border focus-within:bg-card"
			role="search"
		>
			<Search class="size-4 shrink-0 text-muted-foreground" />
			<input
				bind:value={search}
				type="search"
				placeholder="Cari judul, penulis, kategori"
				aria-label="Cari buku"
				class="h-full min-w-0 flex-1 border-0 bg-transparent p-0 pl-1 text-base text-foreground outline-none placeholder:font-medium placeholder:text-muted-foreground focus:ring-0"
			/>
		</form>
	</div>

	<nav class="relative hidden border-t border-border md:block">
		<ul class="mx-auto flex w-full max-w-7xl items-center px-2">
			{#each categories as cat}
				<li>
					<a
						href={cat.href}
						class="flex h-12 items-center px-4 text-sm font-medium tracking-[-0.01em] text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/30"
					>
						{cat.label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
</header>

<SiteNavDrawer bind:open={menuOpen} />

<div id="konten-utama">
	{@render children?.()}
</div>

<footer class="mt-14 border-t border-border bg-card text-sm">
	<div class="mx-auto flex max-w-7xl flex-col gap-y-8 px-4 py-14 text-muted-foreground sm:px-6">
		<div class="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))] lg:gap-x-10">
			<section class="col-span-2 max-w-md md:col-span-1">
				<a href="/" class="mb-5 inline-flex items-center gap-2" aria-label="Tukarbuku beranda">
					<span class="grid size-10 place-items-center rounded-xl bg-primary font-display text-base font-bold text-primary-foreground">TB</span>
					<span class="font-display text-lg font-bold text-foreground">Tukarbuku</span>
				</a>
				<p class="text-base text-foreground">Tukarbuku Indonesia</p>
				<p class="mt-2 max-w-xs text-sm leading-relaxed">
					Marketplace jual beli dan barter buku bekas dengan aman di Indonesia.
				</p>
				<ul class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
					<li>© 2026 Tukarbuku</li>
					<li><a href="/cara-kerja" class="hover:text-foreground">Cara kerja</a></li>
				</ul>
			</section>

			<div>
				<p class="mb-3 text-sm font-medium text-foreground">Jelajahi</p>
				<ul class="flex flex-col gap-y-3">
					<li><a href="/koleksi" class="hover:text-foreground">Semua buku</a></li>
					<li><a href="/koleksi?type=JUAL" class="hover:text-foreground">Dijual</a></li>
					<li><a href="/koleksi?type=BARTER" class="hover:text-foreground">Barter</a></li>
					<li><a href="/favorit" class="hover:text-foreground">Favorit</a></li>
				</ul>
			</div>

			<div>
				<p class="mb-3 text-sm font-medium text-foreground">Jualan</p>
				<ul class="flex flex-col gap-y-3">
					<li><a href="/dashboard/buku-baru" class="hover:text-foreground">Pasang buku</a></li>
					<li><a href="/dashboard" class="hover:text-foreground">Dashboard</a></li>
					<li><a href="/dashboard/transaksi" class="hover:text-foreground">Transaksi</a></li>
					<li><a href="/koleksi" class="hover:text-foreground">Koleksi</a></li>
				</ul>
			</div>

			<div>
				<p class="mb-3 text-sm font-medium text-foreground">Bantuan</p>
				<ul class="flex flex-col gap-y-3">
					<li><a href="/cara-kerja" class="hover:text-foreground">Panduan transaksi</a></li>
					<li><a href="/login" class="hover:text-foreground">Masuk</a></li>
					<li><a href="/dashboard/pesanku" class="hover:text-foreground">Pesan</a></li>
				</ul>
			</div>
		</div>
	</div>
</footer>
