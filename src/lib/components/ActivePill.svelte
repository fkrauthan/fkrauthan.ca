<script lang="ts">
  let { active = false }: { active?: boolean } = $props();
</script>

<span
  class={[
    "rounded-xl border px-2 py-0.5 text-xs",
    active && "border-green-600 text-green-600",
    !active && "border-gray-500 text-gray-500",
  ]}
>
  {active ? "active" : "past"}
</span>
