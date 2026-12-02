<script lang="ts">
	import { cn } from '$lib/utils.js';
	let { class: className, children, ...rest }: any = $props();
</script>
<div class={cn('rounded-2xl border bg-card text-card-foreground', className)} {...rest}>
	{@render children?.()}
</div>
