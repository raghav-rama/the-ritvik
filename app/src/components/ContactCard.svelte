<script lang="ts">
	import Icon from '@iconify/svelte';

	let { href, icon, title }: { href: string; icon: string; title: string } = $props();
</script>

<a {href} target="_blank" rel="noopener noreferrer">
	<div class="container">
		<div class="container__contact-card">
			<div class="container__contact-card__icon">
				<Icon {icon} />
			</div>
			<span>{title}</span>
		</div>
	</div>
</a>

<style>
	a {
		color: var(--black);
		text-decoration: none;
	}
	.container {
		display: flex;
		justify-content: center;
	}
	.container__contact-card {
		transition: transform 0.1s ease-in-out;
		display: flex;
		align-items: center;
		border: 2px solid var(--black);
		border-radius: var(--radius-md);
		padding: 0.5rem 0.75rem;
		width: 100%;
		background: var(--surface-warm);
	}
	.container__contact-card:hover {
		transform: scale(1.02);
	}
	.container__contact-card__icon {
		display: flex;
		align-items: center;
		margin-right: 1rem;
		font-size: var(--font-size-5);
	}
	span {
		flex: 1;
		text-align: center;
		font-size: var(--font-size-3);
		font-weight: 700;
	}
</style>
