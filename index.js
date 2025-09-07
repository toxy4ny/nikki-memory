// Nikki Memory Integration
(function() {
    'use strict';
    
    const MEMORY_SERVER = 'http://127.0.0.1:8001';
    
    async function checkMemoryStats() {
        try {
            const response = await fetch(`${MEMORY_SERVER}/memory_stats`);
            if (response.ok) {
                const stats = await response.json();
                console.log('Memory Server Connected:', stats);
                return stats;
            }
        } catch (error) {
            console.warn('Memory Server offline:', error);
        }
        return null;
    }
    
    // Автоматическая проверка при загрузке
    $(document).ready(async function() {
        console.log('🧠 Nikki Memory Extension Loading...');
        const stats = await checkMemoryStats();
        if (stats) {
            console.log('✅ Memory System Active - Total memories:', stats.total_memories);
        } else {
            console.log('❌ Memory System Offline');
        }
    });
    
})();
