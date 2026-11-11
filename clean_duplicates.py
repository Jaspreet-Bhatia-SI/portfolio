import re

with open('portfolio.html', 'r') as f:
    html = f.read()

# The first Foodzie is at ~171 with Hamburger icon. The second one at ~187 with Shop icon.
# Let's just remove the first Foodzie block and the first Camera block.

# First Foodzie block:
foodzie1 = """                    <div onclick="event.stopPropagation(); window.open('https://foodzie.store', '_blank')" class="flex flex-col items-center gap-1.5 group cursor-pointer">
                        <div class="w-[60px] h-[60px] rounded-[14px] bg-gradient-to-tr from-[#ff9a9e] to-[#fecfef] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform overflow-hidden relative">
                            <iconify-icon icon="solar:hamburger-menu-bold" width="34" class="text-rose-500"></iconify-icon>
                        </div>
                        <span class="text-white text-[11px] font-medium drop-shadow-md">Foodzie</span>
                    </div>

"""

# First Camera block:
camera1 = """                    <div onclick="event.stopPropagation(); openCameraApp()" class="flex flex-col items-center gap-1.5 group cursor-pointer">
                        <div class="w-[60px] h-[60px] rounded-[14px] bg-[#d1d5db] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform relative">
                            <div class="absolute inset-0 bg-gradient-to-b from-transparent to-black/10 rounded-[14px]"></div>
                            <iconify-icon icon="solar:camera-bold" width="36" class="text-[#374151] z-10"></iconify-icon>
                        </div>
                        <span class="text-white text-[11px] font-medium drop-shadow-md">Camera</span>
                    </div>

                    
"""

html = html.replace(foodzie1, "")
html = html.replace(camera1, "")

# And let's fix the togglePhone logic for sharing contact
share_logic = """            // Show phones
            playerGroup.userData.rArm.children.forEach(c => { if(c.geometry === phoneGeo) c.visible = true; });
            state.activeNPC.rArm.children.forEach(c => { if(c.geometry === phoneGeo) c.visible = true; });

            btnShare.classList.add('hidden', 'opacity-0');
"""

new_share_logic = """            // Show phones
            playerGroup.userData.rArm.children.forEach(c => { if(c.geometry === phoneGeo) c.visible = true; });
            state.activeNPC.rArm.children.forEach(c => { if(c.geometry === phoneGeo) c.visible = true; });

            btnShare.classList.add('hidden', 'opacity-0');
            
            // Pop up the iPhone UI
            if (typeof togglePhone === 'function' && document.getElementById('phone-ui').classList.contains('hidden')) {
                togglePhone();
            }
"""

html = html.replace(share_logic, new_share_logic)

with open('portfolio.html', 'w') as f:
    f.write(html)
print("Cleaned up duplicates and fixed phone popup")
