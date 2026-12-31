<script lang="ts">
    import { resolve } from '$app/paths';
    import type { Path } from '$app/types';
    const links : {name: string; href: Path}[] = [
        {
            name: 'Home', href: ''
        },
        {
            name: 'About', href: 'about'
        },
        {
            name: 'Blog', href: 'blog'
        },
        {
            name: 'Projects', href: 'projects'
        }
    ]
</script>

<header class="flex items-center justify-center bg-gray-600 text-white">
    <nav>
        <ol class="list-none flex flex-wrap items-center gap-4">
        {#each links as link (link.name)}
            <li><a href={resolve(link.href)}>{link.name}</a></li>
        {/each}
        </ol>
    </nav>
</header>
<style>
</style>