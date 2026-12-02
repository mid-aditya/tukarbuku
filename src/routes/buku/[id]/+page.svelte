<script lang="ts">
	import type { PageData } from './$types';
	import Badge from '$lib/components/ui/badge.svelte';
	import Avatar from '$lib/components/ui/avatar.svelte';
	import Card from '$lib/components/ui/card.svelte';
	import Button from '$lib/components/ui/button.svelte';
	import BookCard from '$lib/components/book-card.svelte';
	let { data }: { data: PageData } = $props();
	let saved = $state(false);
	const isOwner = $derived(data.viewerId !== null && data.viewerId === data.book.sellerId);
	const createdAt = $derived(
		new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(new Date(data.book.createdAt))
	);
	const statusLabels: Record<string, string> = {
		tersedia: 'Tersedia',
		proses: 'Sedang diproses',
		selesai: 'Sudah terjual',
		dibatalkan: 'Dibatalkan'
	};
	let price = $derived(data.book.listingType === 'JUAL'
		? new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(data.book.price ?? 0)
		: data.book.wantedInExchange);
	const formatPrice = (value: number) =>
		new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
	const metaTitle = $derived(`${data.book.title} oleh ${data.book.author} — Tukarbuku`);
	const metaDescription = $derived(
		`${data.book.title} oleh ${data.book.author}, kondisi ${data.book.condition}, tersedia di ${data.book.city}.`
	);
</script>

<svelte:head>
	<title>{metaTitle}</title>
	<meta name="description" content={metaDescription} />
	<meta property="og:type" content="product" />
	<meta property="og:title" content={metaTitle} />
	<meta property="og:description" content={metaDescription} />
	<meta property="og:image" content={data.book.cover} />
</svelte:head>

<div class="mx-auto max-w-6xl px-4 py-8">
	<nav class="flex gap-2 text-xs text-muted-foreground" aria-label="Breadcrumb"><a href="/koleksi" class="text-primary">Koleksi</a><span>/</span><span class="truncate">{data.book.title}</span></nav>

	<div class="mt-6 grid gap-10 md:grid-cols-2">
		<section>
			<div class="grid h-[480px] place-items-center rounded-xl border bg-muted/50">
				<img src={data.book.cover} alt={`Sampul ${data.book.title}`} width="360" height="500" decoding="async" fetchpriority="high" class="h-96 w-64 object-cover shadow-lg" />
			</div>
			<div class="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
				<img src={data.book.cover} alt="Tampilan sampul depan" loading="lazy" decoding="async" class="h-16 w-12 rounded border object-cover" />
				<div><p class="font-semibold text-foreground">1 foto</p><p>Diunggah pemilik</p></div>
			</div>
		</section>

		<section>
			<div class="flex items-center justify-between">
				<Badge variant={data.book.listingType === 'JUAL' ? 'jual' : 'barter'}>{data.book.listingType === 'JUAL' ? 'Dijual' : 'Barter'}</Badge>
				<Button variant="link" size="sm" onclick={() => (saved = !saved)}>{saved ? 'Tersimpan' : 'Simpan buku'}</Button>
			</div>
			<h1 class="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">{data.book.title}</h1>
			<p class="mt-1 text-muted-foreground">{data.book.author}</p>

			<div class="mt-6 flex flex-col gap-1 border-y py-4">
				<span class="text-xs font-medium tracking-wide text-muted-foreground">{data.book.listingType === 'JUAL' ? 'Harga' : 'Dicari sebagai pengganti'}</span>
				<strong class="text-2xl text-primary">{price}</strong>
			</div>

			<dl class="grid grid-cols-2 border-b text-sm">
				<div class="border-b py-3"><dt class="text-xs text-muted-foreground">Kondisi</dt><dd class="font-medium">{data.book.condition}</dd></div>
				<div class="border-b py-3"><dt class="text-xs text-muted-foreground">Lokasi COD</dt><dd class="font-medium">{data.book.city}</dd></div>
				<div class="py-3"><dt class="text-xs text-muted-foreground">Status</dt><dd class="font-medium">● {statusLabels[data.book.status] ?? 'Tersedia'}</dd></div>
				<div class="py-3"><dt class="text-xs text-muted-foreground">Diposting</dt><dd class="font-medium">{createdAt}</dd></div>
			</dl>

			<Card class="mt-4 bg-muted/50 p-5">
				<h2 class="text-xl font-display font-semibold">Deskripsi dari pemilik</h2>
				<p class="mt-1 whitespace-pre-line text-sm text-muted-foreground">{data.book.description}</p>
			</Card>

			<Card class="mt-4 flex items-center gap-3 p-4">
				<Avatar name={data.book.seller} />
				<div class="min-w-0 flex-1">
					<p class="text-xs text-muted-foreground">Pemilik buku</p>
					<p class="truncate text-sm font-semibold">{data.book.seller}</p>
					<p class="text-xs text-muted-foreground">{data.book.city}</p>
				</div>
				<Button href={`/login?redirectTo=/buku/${data.book.id}`} variant="outline" size="sm">Lihat profil</Button>
			</Card>

			{#if isOwner}
				<Button href={`/dashboard/buku/${data.book.id}/edit`} size="lg" variant="outline" class="mt-4 w-full">Kelola listing ini</Button>
				<p class="mt-2 text-center text-xs text-muted-foreground">Ini listingmu — calon pembeli akan menghubungimu lewat chat.</p>
			{:else if data.viewerId}
				<form method="POST" action="?/chat" class="mt-4">
					<Button type="submit" size="lg" class="w-full">{data.book.listingType === 'JUAL' ? 'Chat penjual' : 'Ajukan barter'}</Button>
				</form>
				<p class="mt-2 text-center text-xs text-muted-foreground">Percakapan terbuka di dashboard → Pesan.</p>
			{:else}
				<Button href={`/login?redirectTo=/buku/${data.book.id}`} size="lg" class="mt-4 w-full">{data.book.listingType === 'JUAL' ? 'Chat penjual' : 'Ajukan barter'}</Button>
				<p class="mt-2 text-center text-xs text-muted-foreground">Masuk dengan Google untuk memulai percakapan.</p>
			{/if}
		</section>
	</div>

	<Card class="mt-12 grid gap-6 bg-muted/50 p-6 md:grid-cols-[240px_1fr]">
		<div><p class="text-xs font-medium tracking-wide text-primary">Panduan transaksi</p><h2 class="mt-1 font-display text-xl font-semibold">Periksa sebelum sepakat.</h2></div>
		<ul class="grid gap-4 text-sm md:grid-cols-3">
			<li><p class="font-semibold">Bertemu di tempat umum.</p><p class="text-muted-foreground">Pilih lokasi ramai dan waktu yang aman.</p></li>
			<li><p class="font-semibold">Periksa kondisi buku.</p><p class="text-muted-foreground">Pastikan sesuai foto dan deskripsi.</p></li>
			<li><p class="font-semibold">Tetap gunakan chat.</p><p class="text-muted-foreground">Simpan riwayat kesepakatan di Tukarbuku.</p></li>
		</ul>
	</Card>

	{#if data.related.length}
		<section class="mt-12" aria-label="Buku lain di kota yang sama">
			<div class="mb-4 flex items-end justify-between">
				<h2 class="font-display text-xl font-semibold tracking-tight md:text-2xl">Buku lain di {data.book.city}</h2>
				<a href={`/koleksi?kota=${encodeURIComponent(data.book.city)}`} class="text-sm font-medium text-primary hover:underline">Lihat semua</a>
			</div>
			<div class="grid grid-cols-2 gap-5 lg:grid-cols-4">
				{#each data.related as book (book.id)}
					<BookCard {book} {formatPrice} />
				{/each}
			</div>
		</section>
	{/if}
</div>
