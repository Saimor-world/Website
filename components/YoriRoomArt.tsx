/** Original, stylised architectural marketing illustration. No client-specific artwork. */
export default function YoriRoomArt({active}:{active:number}){
 const palette=['#e6b7c5','#c6b8e4','#b9d8c6'];
 return <svg viewBox="0 0 640 410" data-room-art={['desk','workshop','cash'][active]} aria-hidden="true">
 <defs><pattern id="yoriPaper" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12L12 0" stroke="#847186" strokeOpacity=".14" strokeWidth=".5"/></pattern></defs>
 <rect width="640" height="410" fill="#eee5e4"/>
 <g stroke="#68586b" strokeWidth="1.25" strokeLinejoin="round">
 <path d="M45 268L317 123 597 269 324 405Z" fill="#918093" opacity=".14" transform="translate(0 10)"/>
 <path d="M49 251L321 106 593 250 322 394Z" fill="#e1d4c7"/>
 <path d="M49 251L321 106 593 250 322 394Z" fill="url(#yoriPaper)"/>
 <path d="M49 251V93L321 20V106Z" fill="#f3e5d8"/>
 <path d="M321 20L593 93V250L321 106Z" fill={palette[active]}/>
 <path d="M49 93L321 20 593 93" fill="none" strokeWidth="2.5"/>
 <path d="M92 120L222 85V166L92 216Z" fill="#b9d7c8"/>
 <path d="M157 103V191M92 166L222 126" fill="none" stroke="#f8eee3" strokeWidth="4"/>
 <path d="M91 220L225 169" stroke="#a08a86" strokeWidth="5"/>
 <path d="M72 241L308 120 567 257" fill="none" stroke="#aa9396" strokeDasharray="2 5"/>
 <path d="M455 94L527 114V183L455 158Z" fill="#f6eee7"/><path d="M467 112L515 126M467 124L507 135M467 136L515 150" stroke="#9e8a9b"/>
 {active===0?<g>
  <path d="M207 226L322 168 420 216 307 278Z" fill="#bd9b86"/><path d="M207 226V235L307 288 420 226V216L307 278Z" fill="#a98477"/>
  <path d="M220 234V283M304 281V331M407 228V277" fill="none" strokeWidth="7" stroke="#aa8a79"/>
  <path d="M268 222L301 205 335 223 303 242Z" fill="#fff3e6"/><path d="M307 206L330 194 362 210 337 223Z" fill="#c6b8e4"/>
  <path d="M287 218L306 228M293 214L312 224" stroke="#9b8998"/>
  <path d="M264 286L312 311 348 291 301 266Z" fill="#d9a7b5"/><path d="M264 286V303L312 328 348 309V291L312 311Z" fill="#bd8f9e"/>
  <path d="M312 328V349M275 307V326M338 313V333" strokeWidth="5" stroke="#947785"/>
 </g>:active===1?<g>
  <path d="M178 233L321 159 469 234 326 307Z" fill="#d3b39b"/><path d="M178 233V243L326 318 469 245V234L326 307Z" fill="#ae8f85"/><path d="M190 245V283M326 317V351M457 245V282" strokeWidth="7" stroke="#947885"/>
  <path d="M230 230L280 204 329 229 279 256Z" fill="#f9edda"/><path d="M287 199L331 177 371 198 328 221Z" fill="#e5b7c5"/><path d="M340 239L382 216 422 237 378 260Z" fill="#b6d6c6"/>
  <path d="M247 231L281 214M257 238L291 220M300 202L326 189" stroke="#92788b"/>
  <path d="M105 201L152 177 173 189 126 213Z" fill="#c4b4d7"/><path d="M105 201V246L126 257 173 233V189L126 213Z" fill="#c4b4d7"/>
 </g>:<g>
  <path d="M216 229L321 173 427 228 322 287Z" fill="#bd9b86"/><path d="M216 229V267L322 323 427 265V228L322 287Z" fill="#a99185"/>
  <path d="M322 287V323M230 245L309 286M230 257L309 298" fill="none" stroke="#826c7c"/>
  <path d="M259 224L294 205 330 224 296 244Z" fill="#f7eddd"/><path d="M267 224L295 210M274 230L301 216" stroke="#9c8b96"/>
  <path d="M340 223L375 205 400 219 365 237Z" fill="#b6d8c6"/>
  <path d="M464 213L527 183 566 204 502 237Z" fill="#d6b7a3"/><path d="M464 213V257L502 278 566 246V204L502 237Z" fill="#c2a48f"/><path d="M514 247L555 226M514 259L555 238" stroke="#8b7784"/>
 </g>}
 <path d="M107 247L128 237 150 248 129 260Z" fill="#b39786"/><path d="M107 247L114 270 129 279 143 270 150 248" fill="#b39786"/><path d="M128 249V204M128 229Q96 218 101 203Q119 202 128 229M128 218Q156 195 159 208Q153 221 128 218" stroke="#819b89" fill="#a8bd9c" strokeWidth="2"/>
 </g><g fill="#79657b" fontFamily="monospace" fontSize="10" letterSpacing="1.2"><text x="23" y="24">YORI / HOUSE STUDY</text><text x="617" y="24" textAnchor="end">0{active+1} / 03</text></g></svg>;
}