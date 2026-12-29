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
        }
    ]
</script>

<header>
    <nav>
    {#each links as link (link.name)}
        <a href={resolve(link.href)}>{link.name}</a>
    {/each}
        
    </nav>
</header>
