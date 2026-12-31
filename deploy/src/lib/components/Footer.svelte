<script lang="ts">
    import { resolve } from '$app/paths';
    import type { Path } from '$app/types';
    const links : {name: string; href: Path}[] = [
        {
            name: 'AI Policy', href: 'aipolicy'
        },
    ]
</script>

<footer class="bg-gray-400 text-white">
    <div>
        <div>
            <!-- Logo/Name -->
            <!-- Links -->
        </div>
        <div>
            <!-- Links to other pages -->
        </div>
        <div>
            <!-- Policies -->
            {#each links as policy (policy.name)}
                <a href={resolve(policy.href)}>{policy.name}</a>
            {/each}
        </div>
    </div>
    <div class="flex items-center justify-center bg-gray-600 text-white ">
        © 2027 Ryan Hoang
    </div>
</footer>
