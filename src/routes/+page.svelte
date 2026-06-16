<script lang="ts">
	import { Naput, NaputMoga } from '$lib/naput';
	import { onMount } from 'svelte';

	let canvas: HTMLCanvasElement;
	let context: CanvasRenderingContext2D;
	const lh = new Naput(false);
	const rh = new Naput(true);

	let width;
	let height;
	let distance;
	let size;

	const queue = [];
	let queueContent = $state('');

	function onkeydown(e) {
		if (e.key === 'Enter' && queueContent.trim() !== '') {
			queue.push(queueContent.trim());
			queueContent = '';
		}
	}

	let time = 0;

	function tick() {
		if (time == 0 && queue.length > 0) {
			const rawMoga = queue.shift();
			const [leftMoga, rightMoga] = NaputMoga.fromString(rawMoga);

			leftMoga && lh.setMoga(leftMoga);
			rightMoga && rh.setMoga(rightMoga);
		}

		lh.tick();
		rh.tick();
	}

	function render() {
		context.fillStyle = '#f7f7f9';
		context.fillRect(0, 0, width, height);

		context.fillStyle = '#ddd';
		context.fillRect(width / 2 - distance / 2, height / 2 + size / 2, distance, height / 2);
		context.beginPath();
		context.arc(width / 2, height / 2 + size / 2, distance / 2, 0, Math.PI * 2);
		context.arc(width / 2, height / 2 - size, size / 2, 0, Math.PI * 2);
		context.fill();

		lh.render(context, width / 2 + distance / 2, height / 2 + size / 2, size);
		rh.render(context, width / 2 - distance / 2, height / 2 + size / 2, size);
	}

	onMount(() => {
		width = 600 * window.devicePixelRatio;
		height = 600 * window.devicePixelRatio;

		distance = 150 * window.devicePixelRatio;
		size = 100 * window.devicePixelRatio;

		canvas.width = width;
		canvas.height = height;
		canvas.style.width = `${width / window.devicePixelRatio}px`;
		canvas.style.height = `${height / window.devicePixelRatio}px`;

		context = canvas.getContext('2d') as CanvasRenderingContext2D;

		setInterval(() => {
			tick();
			render();
		}, 1000 / 30);
	});
</script>

<div class="centerer">
	<canvas bind:this={canvas} class="canvas"></canvas>
	<input class="queue" bind:value={queueContent} {onkeydown} autofocus />
</div>

<style>
	.centerer {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 100vh;
		flex-direction: column;
		gap: 12px;
	}

	.queue {
		padding: 8px;
		font-size: 16px;
		width: 600px;
		outline: none;
		border: none;
		background: #f7f7f9;
		text-align: center;
		box-sizing: border-box;
	}
</style>
