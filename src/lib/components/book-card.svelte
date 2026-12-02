<script lang="ts">
	import Badge from '$lib/components/ui/badge.svelte';
	import { cn } from '$lib/utils.js';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { favorites } from '$lib/stores/favorites.svelte';
	import { Heart, MapPin } from '@lucide/svelte';
	import type { Book } from '$lib/data/books';

	let {
		book,
		formatPrice,
		variant = 'grid',
		compact = false
	}: {
		book: Book;
		formatPrice: (n: number) => string;
		/** grid: catalog tiles; shelf: horizontal carousel on the homepage. */
		variant?: 'grid' | 'shelf';
		showRating?: boolean;
		compact?: boolean;
	} = $props();

	const isGrid = $derived(variant === 'grid');
	const saved = $derived(favorites.has(book.id));
	let pending = $state(false);

	async function toggleSaved(event: MouseEvent) {
		event.preventDefault();
		event.stopPropagation();
		if (pending) return;

		pending = true;
		const result = await favorites.toggle(book.id);
		pending = false;

		if (result === 'auth') {
			goto(`/login?redirectTo=${encodeURIComponent(page.url.pathname + page.url.search)}`);
		}
	}

	const priceLabel = $derived(
		book.listingType === 'JUAL' ? formatPrice(book.price ?? 0) : 'Tukar buku'
	);
</script>

<article class={cn('group flex flex-col', isGrid ? 'h-full' : 'w-40 shrink-0 snap-start sm:w-44 md:w-48')}>
	<a href={`/buku/${book.id}`} class="relative block aspect-[3/4] overflow-hidden rounded-lg bg-muted">
		<img
			src={book.cover}
			alt={`Sampul ${book.title}`}
			loading="lazy"
			decoding="async"
			width={isGrid ? 220 : 176}
			height={isGrid ? 293 : 235}
			class="h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-90"
		/>

		<Badge
			variant={book.listingType === 'JUAL' ? 'jual' : 'barter'}
			class="absolute left-2 top-2 rounded-full text-[10px] font-semibold"
		>
			{book.listingType === 'JUAL' ? 'Dijual' : 'Barter'}
		</Badge>

		<button
			type="button"
			class="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-card/90 text-muted-foreground shadow-sm backdrop-blur transition-colors hover:text-primary disabled:opacity-60"
			aria-label={saved ? 'Hapus dari favorit' : 'Simpan ke favorit'}
			aria-pressed={saved}
			disabled={pending}
			onclick={toggleSaved}
		>
			<Heart class={cn('size-4', saved && 'fill-primary text-primary')} />
		</button>
	</a>

	<div class={cn('flex flex-1 flex-col gap-0.5 px-1', compact ? 'pt-1.5' : 'pt-2.5')}>
		<p class={cn('line-clamp-2 text-sm leading-snug text-foreground', compact && 'text-[13px]')}>
			{book.title}
		</p>
		<p class="text-[11px] text-muted-foreground">{book.author}</p>
		<p class="pt-0.5 font-semibold text-foreground">{priceLabel}</p>
		{#if !compact}
			<div class="flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
				<span class="rounded bg-secondary px-1.5 py-0.5 font-medium text-secondary-foreground">{book.condition}</span>
				<span class="inline-flex items-center gap-1"><MapPin class="size-3" />{book.city}</span>
			</div>
		{/if}
	</div>
</article>
