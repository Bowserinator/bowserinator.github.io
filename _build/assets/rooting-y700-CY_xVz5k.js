const o=[],e="Bowserinator",t="2025-08-17",d=!1,n=`<h2 id="introduction">Introduction</h2>
<div class="callout callout--warning" role="note">
<div class="callout__title">
Warning
</div>
<div class="callout__body">
<p>Disclaimer: I am not responsible for any damages. These were the steps I followed; they may have changed over time. I know for a fact some methods for bootloader unlocking and rooting have changed between models; verify your modal first + if it’s international or chinese version.</p>
</div>
</div>
<p>This is a guide on rooting the Lenovo Legion Y700 (model TB322FC (Snapdragon 8+ Gen 1), Chinese ROM). Can confirm it worked back when I wrote this; sources provided at the end. This guide also assumes you are using Windows.</p>
<h2 id="unlock-the-bootloader">1. Unlock the bootloader</h2>
<div class="callout callout--warning" role="note">
<div class="callout__title">
Warning
</div>
<div class="callout__body">
<p>Unlocking the bootloader will wipe all your personal data (factory reset). Make sure you’ve backed up everything!</p>
</div>
</div>
<div class="callout callout--warning" role="note">
<div class="callout__title">
Warning
</div>
<div class="callout__body">
<p>Relocking the bootloader might brick your device? Proceed with caution.</p>
</div>
</div>
<div class="callout callout--warning" role="note">
<div class="callout__title">
Warning
</div>
<div class="callout__body">
<p>The following may not work if your firmware version <code>&gt;= 1.1.11.263</code>, in which case you need to downgrade first</p>
</div>
</div>
<ol type="1">
<li>Enable developer options by tapping on the Software Version under your tablet’s About Phone settings multiple times.</li>
<li>In developer settings, under general settings, enable USB Debugging and OEM Unlocking.</li>
<li>Plug your tablet in by the USB C port <strong>on the long side</strong> (IMPORTANT). Connect the USB to a PC with <code>adb</code> installed. In a terminal, run the command “adb devices” to confirm your device is recognized, if not install the USB Drivers.
<ul>
<li>Install <code>adb</code> from ie <a class="uri" href="https://androiddatahost.com/l4aqp" rel="noopener noreferrer">https://androiddatahost.com/l4aqp</a></li>
<li><strong>Common issues:</strong>
<ul>
<li>Make sure you authorized your PC’s fingerprint (change USB file transfer type to “no data” from “transfer files” (or vice-versa) on android to get the prompt to pop up if it hasn’t)</li>
<li>Try installing <a class="uri" href="https://androiddatahost.com/nbyn6" rel="noopener noreferrer">https://androiddatahost.com/nbyn6</a> (Qualcomm_USB_Driver_v1.0)</li>
<li>Run <code>adb kill-server</code> then <code>adb-start server</code></li>
<li>Try a different cable or USB port</li>
</ul></li>
</ul></li>
<li>Run the command <code>adb reboot bootloader</code> and now your device will reboot. To confirm it is detected by your PC run <code>fastboot devices</code> and if not install the USB Drivers.</li>
<li>Run <code>fastboot oem unlock-go</code> and let your tablet restart.</li>
</ol>
<p>If this works, you can skip to step 2. Otherwise, you may have a newer version of the tablet and have to do the below (which I had to do).</p>
<p>First we need to get our <code>Bootloader_SN</code>, a 64 char output, with one of two methods below:</p>
<h3 id="method-1">Method 1</h3>
<ol type="1">
<li>Open USB debugging and OEM unlocking of the device.</li>
<li>Connect the device to the computer and run <code>adb shell getprop ro.boot.bootload_sn</code></li>
</ol>
<h3 id="method-2">Method 2</h3>
<ol type="1">
<li><code>adb reboot bootloader</code></li>
<li><code>fastboot getvar all</code>
<ul>
<li>Wait for output, then search for <code>bootloader_SN_Part1</code> and <code>Bootloader_SN_Part2</code></li>
</ul></li>
</ol>
<pre><code>Bootloader_SN(64 chars in total) = Bootloader_SN_Part1 + Bootloader_SN_Part2

Example:
    Bootloader sN Part1: d2a746c23a410256b1f4a94a299880f8
    BootloaderSN Part2：f34a8bbc2dbc6d298d4d322e093a997c
    Bootloader SN=Bootloader SN Part1+ Bootloader SN Part2 =
    d2a746c23a410256b1f4a94a299880f8f34a8bbc2dbc6d298d4d322e093a997c</code></pre>
<hr/>
<p>Next, you need to create a modified <code>.img</code> file to match your device’s <code>Bootloader_SN</code>. The easiest way is to use this: <a class="uri" href="https://jsfiddle.net/2uvz1fwn/" rel="noopener noreferrer">https://jsfiddle.net/2uvz1fwn/</a> or this site: <a class="uri" href="https://lenovobl.neko.ink/" rel="noopener noreferrer">https://lenovobl.neko.ink/</a></p>
<p>Once you’ve created the <code>.img</code> file, in your terminal run:</p>
<pre><code>fastboot flash unlock /path/to/your/sn.img
fastboot oem unlock </code></pre>
<p>Use the volume buttons to select “unlock bootloader” then press power button to confirm, this will factory reset your device and unlock the bootloader.</p>
<h2 id="rooting">2. Rooting</h2>
<p>Tablet should have a boot ramdisk. If it doesn’t follow the Magisk instructions. Double check your tablet’s specific model version for whether you need to patch <code>boot.img</code> or <code>init_boot.img</code>. To get the <code>img</code> file you have two options:</p>
<h3 id="option-1">Option 1</h3>
<p>(You should have already installed the Qualcomm USB driver in the “Unlock the bootloader” step)</p>
<ol type="1">
<li>Install <a class="uri" href="https://qpsttool.com/qpst-tool-v2-7-496" rel="noopener noreferrer">https://qpsttool.com/qpst-tool-v2-7-496</a> extract and run the installer.</li>
<li>In the <code>bin/</code> dir of the installation (for me it was in <code>C:\\Program Files (x86)\\Qualcomm\\QPST\\bin</code>) run the QFIL program.</li>
<li>Connect your tablet via USB with the USB port on the <strong>long side</strong> and then reboot in EDL mode with <code>adb reboot edl</code></li>
<li>The QFIL program should now connect on Qualcomm port 9008
<ul>
<li>You can verify in Windows Device Manager under ports, you should see something like <code>Qualcomm HS-USB QDLoader 9008</code></li>
</ul></li>
<li>In QFIL:
<ul>
<li>Pick flat build (Note: if your method uses <code>contents.xml</code> you should use meta-build, not 100% sure)</li>
<li>Pick the correct programmer for your exact tablet (usually <code>xbl_s_devprg_ns.melf</code> or <code>prog_firehose_ddr.elf</code> for older platforms) – MAKE SURE YOU LOOK UP THE CORRECT ONE! The programmer must match your tablet exactly.</li>
</ul></li>
</ol>
<p>To get the programmer, you can extract it from the firmware ie on <a class="uri" href="https://mirrors.lolinet.com/firmware/lenowow/2023/Y700_2023/TB320FC_CN/" rel="noopener noreferrer">https://mirrors.lolinet.com/firmware/lenowow/2023/Y700_2023/TB320FC_CN/</a>. You can change the year, model ID, and <code>_CN</code> to <code>_ROW</code> (for international) in the url to view other versions.</p>
<ol type="1">
<li>Continuing from step 5 earlier:
<ul>
<li>Pick Tools &gt; Partition Manager</li>
<li>Load and find the boot partition (either named <code>boot_a</code> and <code>boot_b</code> or <code>init_boot_a</code> and <code>init_boot_b</code>). <strong>IMPORTANT</strong> <strong>DO NOT CLICK ERASE OR LOAD IMAGE</strong></li>
</ul></li>
<li>In QFIL still, on ie, <code>boot_a,</code> right click &gt; Manage Partition Data &gt; Click Read Data (<strong>IMPORTANT: DON’T MISCLICK!</strong>), and repeat for <code>boot_b</code> (or <code>init_boot_b</code>).</li>
<li>The extracted files should be in <code>%APPDATA%\\Qualcomm\\QFIL</code>. I recommend you back them up and rename them so you know they are <code>boot_a</code> and <code>boot_b</code> (stock)</li>
</ol>
<h3 id="option-2">Option 2</h3>
<p>Download it off another random guy who did the process already (highly not recommended – you must ensure exact model match + trust the source)</p>
<ul>
<li>Ie, <a class="uri" href="https://xdaforums.com/attachments/y700-8g4-9008-need-to-decompress-zip.6237952/" rel="noopener noreferrer">https://xdaforums.com/attachments/y700-8g4-9008-need-to-decompress-zip.6237952/</a>. Remember these are specific to the exact model + version of your tablet.</li>
<li><a class="uri" href="https://mega.nz/folder/icNnUQ6L#gqfxU4D4cvFEmnV4JnlM7Q" rel="noopener noreferrer">https://mega.nz/folder/icNnUQ6L#gqfxU4D4cvFEmnV4JnlM7Q</a> has pre-flashed ROMs so you don’t need to do the magisk patching step below (CN only)</li>
</ul>
<hr/>
<p>Ok now that you have your <code>.img</code> files, there is one last step figure out if <code>boot_a</code> or <code>boot_b</code> is the active slot. Run:</p>
<div class="sourceCode" id="cb3"><pre class="sourceCode bash"><code class="sourceCode bash"><span id="cb3-1"><a aria-hidden="true" href="#cb3-1" tabindex="-1"></a><span class="ex">adb</span> reboot bootloader</span>
<span id="cb3-2"><a aria-hidden="true" href="#cb3-2" tabindex="-1"></a><span class="ex">fastboot</span> getvar current-slot</span></code></pre></div>
<p>Once you know, install magisk apk <a class="uri" href="https://github.com/topjohnwu/Magisk/releases/latest" rel="noopener noreferrer">https://github.com/topjohnwu/Magisk/releases/latest</a> on your tablet. Open the app and select the <code>boot_a</code> or <code>boot_b</code> img file you determined from the previous step, and patch it. After a while you should get a patched <code>.img</code>.</p>
<div class="sourceCode" id="cb4"><pre class="sourceCode bash"><code class="sourceCode bash"><span id="cb4-1"><a aria-hidden="true" href="#cb4-1" tabindex="-1"></a><span class="ex">adb</span> reboot bootloader </span>
<span id="cb4-2"><a aria-hidden="true" href="#cb4-2" tabindex="-1"></a><span class="ex">fastboot</span> devices <span class="co"># (Check if there is a device connected under fastboot)</span></span>
<span id="cb4-3"><a aria-hidden="true" href="#cb4-3" tabindex="-1"></a></span>
<span id="cb4-4"><a aria-hidden="true" href="#cb4-4" tabindex="-1"></a><span class="co"># !!! README BEFORE COPY PASTING !!!</span></span>
<span id="cb4-5"><a aria-hidden="true" href="#cb4-5" tabindex="-1"></a><span class="co"># !!! README BEFORE COPY PASTING !!!</span></span>
<span id="cb4-6"><a aria-hidden="true" href="#cb4-6" tabindex="-1"></a><span class="co"># !!! README BEFORE COPY PASTING !!!</span></span>
<span id="cb4-7"><a aria-hidden="true" href="#cb4-7" tabindex="-1"></a><span class="co"># !!! README BEFORE COPY PASTING !!!</span></span>
<span id="cb4-8"><a aria-hidden="true" href="#cb4-8" tabindex="-1"></a><span class="co"># See https://topjohnwu.github.io/Magisk/install.html</span></span>
<span id="cb4-9"><a aria-hidden="true" href="#cb4-9" tabindex="-1"></a><span class="co"># The below depends on your file, ie for \`boot\` use fastboot flash boot &lt;your patched img&gt; instead</span></span>
<span id="cb4-10"><a aria-hidden="true" href="#cb4-10" tabindex="-1"></a><span class="ex">fastboot</span> flash init_boot Magick_aoxh-29001.img <span class="co"># (Write (Magick_aoxh-29001.img) to init_oot partition)</span></span>
<span id="cb4-11"><a aria-hidden="true" href="#cb4-11" tabindex="-1"></a></span>
<span id="cb4-12"><a aria-hidden="true" href="#cb4-12" tabindex="-1"></a><span class="ex">fastboot</span> reboot <span class="co"># (Fastboot mode restarts to the system)</span></span></code></pre></div>
<p>After starting the device, open Magisk again to check if the root is working properly.</p>
<h2 id="sources">Sources</h2>
<ul>
<li><a class="uri" href="https://www.reddit.com/r/androidroot/comments/194umrl/lenovo_y700_2023_root_guide_january_2024/" rel="noopener noreferrer">https://www.reddit.com/r/androidroot/comments/194umrl/lenovo_y700_2023_root_guide_january_2024/</a></li>
<li><a class="uri" href="https://xdaforums.com/t/guide-unbrick-lenovo-y700-tablet.4509297/" rel="noopener noreferrer">https://xdaforums.com/t/guide-unbrick-lenovo-y700-tablet.4509297/</a></li>
<li><a class="uri" href="https://xdaforums.com/t/y700-2023-gen_2-regional-rom-flashing-guide.4685115/page-4" rel="noopener noreferrer">https://xdaforums.com/t/y700-2023-gen_2-regional-rom-flashing-guide.4685115/page-4</a></li>
<li><a class="uri" href="https://xdaforums.com/t/lenovo-legion-y700-4th-generation-tb322fc-8g4-unlock-bootloader.4743906/" rel="noopener noreferrer">https://xdaforums.com/t/lenovo-legion-y700-4th-generation-tb322fc-8g4-unlock-bootloader.4743906/</a></li>
<li><a class="uri" href="https://xdaforums.com/t/y700-2023-gen_2-regional-rom-flashing-guide.4685115/" rel="noopener noreferrer">https://xdaforums.com/t/y700-2023-gen_2-regional-rom-flashing-guide.4685115/</a></li>
<li><a class="uri" href="https://xdaforums.com/t/lenovo-legion-tab-y700-will-never-be-region-unlockable-unless-you-are-insane.4689007/" rel="noopener noreferrer">https://xdaforums.com/t/lenovo-legion-tab-y700-will-never-be-region-unlockable-unless-you-are-insane.4689007/</a></li>
<li><a class="uri" href="https://www.bilibili.com/opus/835690813516152857" rel="noopener noreferrer">https://www.bilibili.com/opus/835690813516152857</a></li>
</ul>
<h2 id="other-notes">Other notes:</h2>
<ul>
<li>To turn off game assistant, <code>Settings -&gt; Applications -&gt; Show system apps -&gt; Game Assistant -&gt; Show on top of other apps -&gt; Disallow</code></li>
</ul>
<h2 id="sn.img-layout">sn.img layout</h2>
<pre><code>Offset   Hexadecimal bytes                  Description
------   --------------------------------   ---------------------------
0000     31 61 32 62 6c 65 6e 6f            Magic signature
0008     76 6f 33 63 34 64 35 65            Magic signature
0010     00 00 00 00                        Major version: 0
0014     01 00 00 00                        Minor version: 1
0018     00 00 00 00 00 00 00 00            ?? Reserved?
0020     01 00 00 00                        ??
0024     XX XX XX XX XX XX XX XX            Serial number
002C     XX XX XX XX XX XX XX XX            Serial number
0034     ...                                Serial number
0063     XX                                 Last serial byte
0064     00 00 00 00 00 00 00 00            Padding
006C     00 00 00 00 00 00 00 00            Padding
...
0163     00                                 Last byte</code></pre>`,a="rooting-y700",c=!1,i="This is a guide on rooting the Lenovo Legion Y700 (model TB322FC (Snapdragon 8+ Gen 1), Chinese ROM). Can confirm it worked back when I wrote this; sources provided at the end. This guide also…",r=["programming"],s="Rooting the Lenovo Y700",h=!0,l='<aside aria-labelledby="toc-title" class="toc"><h2 class="toc__title" id="toc-title">Table of Contents</h2><nav aria-label="Table of Contents" class="toc__nav"><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#introduction">Introduction</a></li><li class="toc__item"><a class="toc__link" href="#unlock-the-bootloader">1. Unlock the bootloader</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#method-1">Method 1</a></li><li class="toc__item"><a class="toc__link" href="#method-2">Method 2</a></li></ul></li><li class="toc__item"><a class="toc__link" href="#rooting">2. Rooting</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#option-1">Option 1</a></li><li class="toc__item"><a class="toc__link" href="#option-2">Option 2</a></li></ul></li><li class="toc__item"><a class="toc__link" href="#sources">Sources</a></li><li class="toc__item"><a class="toc__link" href="#other-notes">Other notes:</a></li><li class="toc__item"><a class="toc__link" href="#sn.img-layout">sn.img layout</a></li></ul></nav></aside>',u=null,p=1167,b={attachments:o,author:e,date:t,draft:!1,html:n,slug:a,story:!1,summary:i,tags:r,title:s,toc:!0,toc_html:l,updated:null,words:1167};export{o as attachments,e as author,t as date,b as default,d as draft,n as html,a as slug,c as story,i as summary,r as tags,s as title,h as toc,l as toc_html,u as updated,p as words};
