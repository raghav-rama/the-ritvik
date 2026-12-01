<script lang="ts">
	import { navigating } from '$app/state';
</script>

<!--
	Thin top bar while a navigation is in flight. Unlike the old full-page loader,
	this never unmounts the page, so cross-page hash links (e.g. /blog -> /#services)
	can still scroll to their target.
-->
{#if navigating.to}
	<div class="progress" role="progressbar" aria-label="Loading page"></div>
{/if}

<style>
	.progress {
		position: fixed;
		top: 0;
		left: 0;
		z-index: 50;
		height: 3px;
		width: 100%;
		background: var(--accent);
		transform-origin: left;
		animation: grow 1.2s ease-out forwards;
	}

	@keyframes grow {
		from {
			transform: scaleX(0.05);
		}
		to {
			transform: scaleX(0.85);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.progress {
			animation: none;
			transform: scaleX(0.6);
		}
	}
</style>
