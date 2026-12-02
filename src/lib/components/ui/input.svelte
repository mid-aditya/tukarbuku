<script lang="ts">
	import { cn } from '$lib/utils.js';
	let { class: className, value = $bindable(''), ref = $bindable(null), ...rest }: any = $props();
</script>
<input bind:this={ref} bind:value class={cn('flex h-10 w-full rounded-xl border border-input bg-background px-3.5 py-1 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-border focus-visible:ring-2 focus-visible:ring-ring/30 disabled:opacity-50', className)} {...rest} />
