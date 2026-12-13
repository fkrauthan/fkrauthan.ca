<script lang="ts">
  import Cafe from "~icons/ion/cafe";

  import ThemedIcon from "./ThemedIcon.svelte";
</script>

<a href="https://www.buymeacoffee.com/fkrauthan" target="_blank" rel="noopener noreferrer">
  <div
    class="absolute top-28 left-0 z-20 rounded-r bg-yellow-400 p-1 text-gray-800 shadow-lg hover:bg-yellow-200 sm:p-2 dark:bg-yellow-700 dark:text-gray-300 dark:hover:bg-yellow-600 dark:hover:text-gray-200"
  >
    <div class="hidden sm:block">Buy me</div>
    <div class="pt-2 text-center">
      <ThemedIcon component={Cafe} darkColor="#D1D5DBFF" class="inline-block" width="25px" height="25px" />
    </div>
  </div>
</a>
