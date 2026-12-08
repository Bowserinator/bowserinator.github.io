const e=[],o="Bowserinator",t="2026-12-07",s=!1,n=`<h2 id="introduction">Introduction</h2>
<p>Clip Studio Paint has a companion mode where you can link your phone with your PC by scanning a QR code, and then control stuff like change tool, color, etc…</p>
<p>I wanted to try using a perceptually uniform color picker in CSP, and this seemed to be the easiest way to implement one, with <code>(my color picker) &lt;-- companion mode api ---&gt; CSP</code>.</p>
<p>The code is at <a class="uri" href="https://github.com/Bowserinator/csp-colorpicker/blob/master/csp/csp_client.py" rel="noopener noreferrer">https://github.com/Bowserinator/csp-colorpicker/blob/master/csp/csp_client.py</a>. Tested on <code>CSP EX 64bit 4.0.0.202503071320</code></p>
<h2 id="protocol">Protocol</h2>
<h3 id="initial-connection">Initial Connection</h3>
<ol type="1">
<li>File &gt; Connect to Smartphone, generates a QR code with a <code>?s=</code> url parameter</li>
<li>The url parameter is XOR-encrypted with <code>74 b2 92 5b 4a 21 da</code> (7 byte key) repeating, decrypt by XOR-ing again.</li>
<li>The resulting url is a tab-deliminated string: <code>(ips)\\t(port)\\t(otp)\\t(version)</code>
<ul>
<li><code>(ips)</code> is a csv of all local ips of your PC</li>
<li><code>(port)</code> is random (or, I think you can fix it in settings) port</li>
<li><code>(otp)</code> see section below</li>
<li><code>(version)</code> version of PC CSP</li>
</ul></li>
</ol>
<h3 id="commands">Commands</h3>
<pre><code>\\x01$tcp_remote_command_protocol_version=1.0\\x1e$command=&lt;COMMAND&gt;\\x1e$serial=&lt;SERIAL&gt;\\x1e$detail=&lt;DETAIL&gt;\\x1e\\x00</code></pre>
<ul>
<li>Command is the command name</li>
<li>Serial starts at <code>1</code> on initial handshake and increments for each command sent.</li>
<li>Detail is a serialized JSON object/array, or plain string, can be empty</li>
</ul>
<p>Server responses are in the same format:</p>
<pre><code>\\x01$tcp_remote_command_protocol_version=1.0\\x1e$command=&lt;CMD&gt;\\x1e$serial=&lt;N&gt;\\x1e$detail=&lt;JSON&gt;\\x1e\\x00</code></pre>
<h2 id="general-process">General Process</h2>
<ol type="1">
<li>Connect to (host, port) and send the <code>Authenticate</code> command with <code>serial=1</code>
<ul>
<li>The details array should be <code>[version, encrypted_otp, "8bb5f2eccdd2c997"]</code></li>
<li>Encrypted OTP is the server OTP XOR-encrypted with <code>b6 d5 92 c4 a7 83 e1 b6</code> repeating</li>
<li>The last field is random bytes, doesn’t matter what you put as long as length is correct</li>
</ul></li>
<li>The server will respond with either a error with <code>AuthErrorReason</code> if the QR code is invalid or expired</li>
<li>You must send a <code>TellHeartBeat</code> command at least once per second or the server will disconnect you.</li>
</ol>
<p>Available commands (see the code for exact fields):</p>
<ul>
<li><code>TellHeartBeat</code>: Keepalive, <code>details=""</code></li>
<li><code>SyncColorCircleUIState</code>: Empty details to get current UI / tool state, else a json object with keys:
<ul>
<li><code>ColorSelectionModel</code> to HSV or HSL (color square or triangle toggle)</li>
<li><code>CurrentColorIndex</code>: <code>0</code> for main color, <code>1</code> for secondary</li>
<li><code>CurrentToolBrushSize</code>: Current brush size in <code>px</code></li>
<li><code>CurrentToolAlphaPercent</code>: Brush opacity, <code>0-100</code></li>
<li><code>IsColorTransparent</code>: For setting/getting erase mode (where brush is treated as eraser)</li>
<li>Color channel keys. All values are a fraction out of <code>(1 &lt;&lt; 32) - 1</code>, where <code>(1&lt;&lt;32)-1 = 255</code>
<ul>
<li>For HSV: <code>HSVColorMainH, HSVColorMainS, HSVColorMainV, HSVColorSubH, HSVColorSubS, HSVColorSubV</code></li>
<li>For HSL: <code>HLSColorMainH, HLSColorMainS, HLSColorMainL, HLSColorSubH, HLSColorSubS, HLSColorSubL</code></li>
</ul></li>
</ul></li>
<li><code>SetCurrentColor</code> - see above, values are out of <code>(1 &lt;&lt; 32) - 1</code>, client to server only
<ul>
<li>For HSV: <code>HSVColorH, HSVColorS, HSVColorV, "ColorSpaceKind": "HSV"</code></li>
<li>For HSL: <code>HLSColorH, HLSColorS, HLSColorL, "ColorSpaceKind": "HLS"</code></li>
<li><code>IsColorTransparent</code>: For setting/getting erase mode (where brush is treated as eraser)</li>
<li><code>ColorIndex</code>: <code>0</code> for main color, <code>1</code> for secondary</li>
</ul></li>
<li><code>SetAlpha</code> (client to server only)
<ul>
<li>Detail is just a plain integer from 0 to 100.</li>
</ul></li>
</ul>
<h2 id="how-did-i-discover-it">How did I discover it?</h2>
<ol type="1">
<li>The first thing to do was scan the QR code (obviously), which gave a URL with an encrypted blob at the end. I generated several and noticed while the prefix remained unchanged, the last few bytes would change slightly.</li>
<li>I tried changing the port, and found a few bytes that changed. Interestingly, the number of bytes that changed was equal to the number of characters changed, suggesting the port was sent as a string. I suspected it was XOR-encryption but there weren’t enough bytes in the port to make sure.</li>
<li>The first couple of bytes seemed elusive, so I asked a friend to send her QR code result. The first 8 bytes matched, and the 9th was different by one. At that moment, I had a brain blast: either the first few bytes were <code>192.168.</code> (with my friend on the <code>1</code> subnet and me on <code>0</code>), or less likely, <code>https://</code>. With some luck, the first gave the full XOR key and a reasonable decryption.</li>
<li>I also started capturing traffic from my phone connecting to my PC. Part of the message seemed to have random bytes, probably some auth.</li>
<li>Managed to figure out the constantly changing number was an OTP, with XOR encryption, but there were still some extra bytes left over. I tried making a python prototype but it wouldn’t connect.</li>
<li>Those random bytes turned out to be padding or reserved, but due to some unrelated issue my simple python socket prototype wouldn’t connect… and I was convinced the last few bytes were another layer of auth.</li>
<li>I decompiled the CSP mobile app, tracked down the section that does the auth, and found… it literally fills the last few bytes with random junk. (When I did this, I didn’t really use AI so you can imagine my suffering! The time wasted!)</li>
<li>I fixed the issue with the python program (forgot what it was) and got it to connect (YAY!)</li>
</ol>
<p>Afterwards, some more wireshark captures from CSP got the protocol down.</p>`,i="csp-reverse-engineer",d=!1,l="Clip Studio Paint has a companion mode where you can link your phone with your PC by scanning a QR code, and then control stuff like change tool, color, etc…",r=["programming"],a="CSP Mobile API RE",h=!0,c='<aside aria-labelledby="toc-title" class="toc"><h2 class="toc__title" id="toc-title">Table of Contents</h2><nav aria-label="Table of Contents" class="toc__nav"><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#introduction">Introduction</a></li><li class="toc__item"><a class="toc__link" href="#protocol">Protocol</a><ul class="toc__list"><li class="toc__item"><a class="toc__link" href="#initial-connection">Initial Connection</a></li><li class="toc__item"><a class="toc__link" href="#commands">Commands</a></li></ul></li><li class="toc__item"><a class="toc__link" href="#general-process">General Process</a></li><li class="toc__item"><a class="toc__link" href="#how-did-i-discover-it">How did I discover it?</a></li></ul></nav></aside>',u=null,p=785,m={attachments:e,author:o,date:t,draft:!1,html:n,slug:i,story:!1,summary:l,tags:r,title:a,toc:!0,toc_html:c,updated:null,words:785};export{e as attachments,o as author,t as date,m as default,s as draft,n as html,i as slug,d as story,l as summary,r as tags,a as title,h as toc,c as toc_html,u as updated,p as words};
