import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{s as t}from"./vendor-D_ZoKgCH.js";import{c as n,r,t as i}from"./vendor-react-B0mYWzBt.js";import{$t as a,An as o,H as s,I as c,Ln as l,Ot as u,Pt as d,S as f,h as p,i as m,lt as h,on as g,t as _,xt as v,yn as y,z as b}from"./vendor-icons-DeObSd1B.js";import{k as x}from"./index-Bhq_1Gzd.js";import{t as S}from"./downloads-BpKYHMIc.js";import{t as C}from"./TrustBadge-C9jaryY5.js";import{t as w}from"./CodeBlock-1r0zgoYx.js";var T=e(t(),1),E=i(),D=[{grp:`docs.navGettingStarted`},{id:`quickstart`,label:`docs.navQuickstart`,icon:f},{id:`auth`,label:`docs.navAuth`,icon:d},{grp:`docs.navIntegration`},{id:`hosted`,label:`docs.navHosted`,icon:u},{id:`create-payment`,label:`docs.navCreatePayment`,icon:g},{id:`verify`,label:`docs.navVerify`,icon:y},{id:`errors`,label:`docs.navErrors`,icon:p},{id:`webhooks`,label:`docs.navWebhooks`,icon:m},{id:`paypal-sandbox`,label:`docs.navPaypalSandbox`,icon:f},{grp:`docs.navAutomationsGrp`},{id:`automations`,label:`docs.navAutomations`,icon:_},{id:`automations-email`,label:`docs.navAutomationsEmail`,icon:v},{id:`automations-telegram`,label:`docs.navAutomationsTelegram`,icon:s},{id:`automations-webhooks`,label:`docs.navAutomationsWebhooks`,icon:m},{id:`automations-settings`,label:`docs.navAutomationsSettings`,icon:b},{grp:`docs.navAutoBotsGrp`},{id:`autobots`,label:`docs.navAutobots`,icon:o},{grp:`docs.navDownloads`},{id:`downloads`,label:`docs.navSdks`,icon:h},{grp:`docs.navShowcase`},{id:`badge`,label:`docs.navBadge`,icon:l}],O=()=>{let{t:e}=x(),t=n(),[i,s]=(0,T.useState)(`quickstart`);return(0,T.useEffect)(()=>{let e=(t.hash||``).replace(`#`,``);e&&D.some(t=>t.id===e)&&s(e)},[t.hash]),(0,E.jsxs)(`div`,{className:`docs-shell`,children:[(0,E.jsxs)(`aside`,{className:`docs-side`,children:[D.map((t,n)=>t.grp?(0,E.jsx)(`div`,{className:`grp`,children:e(t.grp)},n):(0,E.jsxs)(`button`,{onClick:()=>s(t.id),className:`docs-nav-btn ${i===t.id?`on`:``}`,children:[(0,E.jsx)(t.icon,{size:17}),` `,e(t.label)]},t.id)),(0,E.jsx)(`div`,{className:`grp`,children:e(`docs.navTrust`)}),(0,E.jsxs)(r,{to:`/security`,className:`docs-nav-btn`,style:{textDecoration:`none`},children:[(0,E.jsx)(c,{size:17}),` `,e(`docs.navSecurity`)]}),(0,E.jsxs)(r,{to:`/status`,className:`docs-nav-btn`,style:{textDecoration:`none`},children:[(0,E.jsx)(y,{size:17}),` `,e(`docs.navStatus`)]})]}),(0,E.jsxs)(`main`,{className:`docs-main`,children:[i===`quickstart`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.quickstartTitle`)}),(0,E.jsxs)(`p`,{children:[`Welcome to the SamirProPayments API. The API base is `,(0,E.jsx)(`code`,{className:`inline`,children:`https://api.samirpropayments.online`}),` and every response is JSON. Most merchants integrate in one of two ways: the no-code `,(0,E.jsx)(`strong`,{children:`Hosted Checkout`}),` redirect (see the Integration Guide), or direct API sessions:`]}),(0,E.jsx)(r,{to:`/integration`,style:{textDecoration:`none`,display:`block`,margin:`22px 0 6px`},children:(0,E.jsxs)(`div`,{style:{background:`linear-gradient(120deg, #1B1035, #33205C)`,borderRadius:`16px`,padding:`22px 24px`,display:`flex`,gap:`16px`,alignItems:`center`,flexWrap:`wrap`},children:[(0,E.jsx)(`span`,{className:`feature-ic`,style:{background:`linear-gradient(135deg,#EC008C,#FF7A18)`,color:`#fff`,width:50,height:50,borderRadius:14,flex:`none`},children:(0,E.jsx)(u,{size:24})}),(0,E.jsxs)(`span`,{style:{flex:`1 1 260px`},children:[(0,E.jsx)(`strong`,{style:{display:`block`,color:`#fff`,fontSize:`17px`},children:e(`docs.guideCardTitle`)}),(0,E.jsx)(`span`,{style:{color:`#C9C2E0`,fontSize:`14px`,lineHeight:1.55,display:`block`,marginTop:`4px`},children:e(`docs.guideCardSub`)})]}),(0,E.jsx)(`span`,{className:`btnx btnx--primary btnx--sm`,style:{flex:`none`},children:e(`docs.openGuide`)})]})}),(0,E.jsxs)(`div`,{className:`callout warn`,children:[(0,E.jsxs)(`h4`,{children:[(0,E.jsx)(c,{size:17}),` `,e(`docs.testModeTitle`)]}),(0,E.jsxs)(`p`,{children:[`Every store has separate `,(0,E.jsx)(`strong`,{children:`test credentials`}),`. Sessions created with them run the full checkout in an isolated sandbox (ids start with `,(0,E.jsx)(`code`,{className:`inline`,children:`SPP-T-`}),`), cost nothing, and send no real emails or webhooks. Generate them in `,(0,E.jsx)(`code`,{className:`inline`,children:`Dashboard → Stores → API Credentials & Test Mode`}),`, simulate incoming payments from `,(0,E.jsx)(`code`,{className:`inline`,children:`Dashboard → Stores → API Credentials & Test Mode → Simulate payment`}),`, and switch to your live credentials when you are ready. Details in the Authentication section.`]}),(0,E.jsxs)(`p`,{style:{marginTop:`8px`},children:[`One plan note: generating API credential pairs is a paid-plan feature (Starter and above). The dashboard's `,(0,E.jsx)(`strong`,{children:`Open Test Checkout`}),` still works for every store — a test key is created automatically there. On the free plan, integrate with the Hosted Checkout link and confirm payments with check-status — no keys needed.`]})]}),(0,E.jsx)(`h2`,{children:e(`docs.step1`)}),(0,E.jsx)(`p`,{children:`When a customer is ready to pay, create a session with your store credentials. The session is stamped with your store server-side — the merchant identity always comes from the key, never from the request body.`}),(0,E.jsx)(w,{code:`curl -X POST https://api.samirpropayments.online/api/create-payment-session \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: spp_store_9f2c…" \\
  -H "x-api-secret: sk_live_…" \\
  -d '{
    "merchantOrderId": "ORD-1042",
    "amount": 850,
    "currency": "BDT",
    "callbackUrl": "https://yourshop.com/payment-return"
  }'

→ 200
{
  "success": true,
  "gatewayPaymentId": "SPP-261011-143022-K7QX2M",
  "expiresAt": 1760196322000,
  "remainingSeconds": 900,
  "ttlSeconds": 900
}`,className:`codeblock`}),(0,E.jsx)(w,{code:`// Node.js (fetch)
const res = await fetch('https://api.samirpropayments.online/api/create-payment-session', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': process.env.SPP_API_KEY,
    'x-api-secret': process.env.SPP_API_SECRET,
  },
  body: JSON.stringify({
    merchantOrderId: order.id,
    amount: order.total,
    currency: 'BDT',
    callbackUrl: 'https://yourshop.com/payment-return',
  }),
});
const session = await res.json();
// session.gatewayPaymentId → "SPP-…" (or "SPP-T-…" in test mode)`,className:`codeblock`}),(0,E.jsx)(w,{code:`<?php // PHP (cURL)
$ch = curl_init('https://api.samirpropayments.online/api/create-payment-session');
curl_setopt_array($ch, [
  CURLOPT_POST => true,
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_HTTPHEADER => [
    'Content-Type: application/json',
    'x-api-key: ' . getenv('SPP_API_KEY'),
    'x-api-secret: ' . getenv('SPP_API_SECRET'),
  ],
  CURLOPT_POSTFIELDS => json_encode([
    'merchantOrderId' => $orderId,
    'amount' => 850,
    'currency' => 'BDT',
    'callbackUrl' => 'https://yourshop.com/payment-return',
  ]),
]);
$session = json_decode(curl_exec($ch), true);
// $session['gatewayPaymentId'] → "SPP-…"`,className:`codeblock`}),(0,E.jsx)(`h2`,{children:e(`docs.step2`)}),(0,E.jsxs)(`p`,{children:[`Send the customer to the hosted checkout with the `,(0,E.jsx)(`strong`,{children:`same orderId`}),` you used in Step 1 — the checkout resumes your session (same Gateway Payment ID, same 15-minute window) instead of starting a new one:`]}),(0,E.jsx)(w,{code:`https://samirpropayments.online/checkout?orderId=ORD-1042&amount=850&merchant=Your%20Store%20Name&callbackUrl=https%3A%2F%2Fyourshop.com%2Fpayment-return

// Example — a ৳850 checkout for the store "Demo Gadget Shop":
https://samirpropayments.online/checkout?orderId=ORD-1042&amount=850&merchant=Demo%20Gadget%20Shop&callbackUrl=https%3A%2F%2Fyourshop.com%2Fpayment-return`,className:`codeblock`}),(0,E.jsxs)(`p`,{children:[`The customer picks a method, pays to `,(0,E.jsx)(`em`,{children:`your own`}),` receiving number, and the gateway verifies the payment automatically. Sessions stay valid for `,(0,E.jsx)(`strong`,{children:`15 minutes by default`}),` — each store can set its own payment window (5–60 minutes) in Dashboard → Stores; re-opening the same orderId resumes the same session and never extends the window.`]}),(0,E.jsxs)(`p`,{children:[`Include your store id (`,(0,E.jsx)(`code`,{className:`inline`,children:`&store=YOUR_STORE_ID`}),`) in the link when you have one — links the dashboard and the Link Builder create carry it automatically. The id pins the session to your exact store; a name-only link resolves by name and can be refused when another merchant uses the same name.`]}),(0,E.jsx)(`h2`,{children:e(`docs.step3`)}),(0,E.jsxs)(`p`,{children:[`When a payment completes, we POST a `,(0,E.jsx)(`code`,{className:`inline`,children:`payment.success`}),` webhook to the URL saved in `,(0,E.jsx)(`code`,{className:`inline`,children:`Dashboard → API & Webhooks`}),`. Treat it as a trigger, then confirm with check-status before fulfilling the order — never trust the browser redirect alone.`]}),(0,E.jsx)(w,{code:`// Node.js (Express) — webhook receiver
app.post('/webhooks/samirpropayments', express.json(), async (req, res) => {
  res.sendStatus(200); // answer fast, process in your queue
  const { type, data } = req.body || {};
  if (type !== 'payment.success') return;
  // data.orderId is YOUR order id; data.gatewayId is the SPP-… session id.
  const check = await fetch(
    'https://api.samirpropayments.online/api/check-status' +
    '?gatewayPaymentId=' + data.gatewayId +
    '&orderId=' + data.orderId +
    '&account=' + data.sender +
    '&amount=' + data.amount +
    '&method=' + encodeURIComponent(data.method)
  ).then(r => r.json());
  if (check.verified) markOrderPaid(data.orderId, data.trxId);
});`,className:`codeblock`}),(0,E.jsx)(w,{code:`curl "https://api.samirpropayments.online/api/check-status?gatewayPaymentId=SPP-261011-143022-K7QX2M&orderId=ORD-1042&account=01712345678&amount=850&method=bkash"

→ 200 { "verified": true, "orderId": "SPP-261011-143022-K7QX2M", "totalPaid": 850 }`,className:`codeblock`}),(0,E.jsxs)(`p`,{children:[`In check-status answers, `,(0,E.jsx)(`code`,{className:`inline`,children:`orderId`}),` echoes the `,(0,E.jsx)(`strong`,{children:`gateway session id`}),` (`,(0,E.jsx)(`code`,{className:`inline`,children:`SPP-…`}),`). Your own order id is the one you created the session with — and it is what the webhook's `,(0,E.jsx)(`code`,{className:`inline`,children:`data.orderId`}),` carries.`]}),(0,E.jsx)(`h2`,{children:e(`docs.checklist`)}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:`1. Get your API keys.`}),` Log in to your Merchant Dashboard and open `,(0,E.jsx)(`code`,{className:`inline`,children:`Stores → API Credentials & Test Mode`}),` on your store's card to generate its API key and secret. Keys are per-store. The secret is shown only once — only its hash is stored — so copy it somewhere safe; regenerating it invalidates the old one. Generating keys is a paid-plan feature (Starter and above); on the free plan, use the Hosted Checkout link instead — it needs no keys.`]}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:`2. Add your payment numbers.`}),` In the dashboard, add the bKash / NAGAD / Rocket / Upay numbers your customers will pay, and keep the Spro Pay app connected with your store's SMS API key so payments can be verified automatically. Verification matches incoming payments against your receiving setup plus the sender number, the exact amount and the method the customer picked.`]})]}),i===`auth`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.authTitle`)}),(0,E.jsxs)(`p`,{children:[`Keys are `,(0,E.jsx)(`strong`,{children:`per-store`}),`: generate them in `,(0,E.jsx)(`code`,{className:`inline`,children:`Dashboard → Stores → API Credentials & Test Mode`}),`. The API key (`,(0,E.jsx)(`code`,{className:`inline`,children:`spp_store_…`}),` live, `,(0,E.jsx)(`code`,{className:`inline`,children:`spp_test_…`}),` test) is a public identifier; the secret is shown `,(0,E.jsx)(`strong`,{children:`only once`}),` at generation — the server stores just its SHA-256 hash — and regenerating it invalidates the old secret immediately.`]}),(0,E.jsxs)(`div`,{className:`callout warn`,children:[(0,E.jsxs)(`h4`,{children:[(0,E.jsx)(c,{size:17}),` `,e(`docs.keysSafe`)]}),(0,E.jsx)(`p`,{children:`Anyone with your store's key + secret can create payment sessions as that store. Do not commit them to GitHub, and regenerate the secret from the dashboard if one leaks.`})]}),(0,E.jsxs)(`p`,{children:[`Send the pair as headers when creating a session (body fields `,(0,E.jsx)(`code`,{className:`inline`,children:`apiKey`}),` / `,(0,E.jsx)(`code`,{className:`inline`,children:`apiSecret`}),` work too). The session is then stamped with that store automatically — the merchant identity is resolved from the key server-side, never taken from the request body:`]}),(0,E.jsx)(w,{code:`POST /api/create-payment-session
x-api-key: spp_store_9f2c…
x-api-secret: sk_live_…

{ "amount": 850, "merchantOrderId": "ORD-1042",
  "callbackUrl": "https://yourshop.com/orders/return" }

→ 200 { "success": true, "gatewayPaymentId": "SPP-261011-143022-K7QX2M",
        "expiresAt": 1760196322000, "remainingSeconds": 900, "ttlSeconds": 900 }`,className:`codeblock`}),(0,E.jsxs)(`p`,{children:[`A wrong key or secret returns `,(0,E.jsx)(`code`,{className:`inline`,children:`401`}),` — credentials are never silently downgraded. A `,(0,E.jsx)(`strong`,{children:`live`}),` key always requires its secret; a `,(0,E.jsx)(`strong`,{children:`test`}),` key on its own can open a sandbox session (that is how the dashboard's Open Test Checkout works).`]}),(0,E.jsx)(`h2`,{children:e(`docs.sandboxTitle`)}),(0,E.jsxs)(`p`,{children:[`Sessions created with `,(0,E.jsx)(`strong`,{children:`test credentials`}),` — or with `,(0,E.jsx)(`code`,{className:`inline`,children:`"testMode": true`}),` plus a test key — run the `,(0,E.jsx)(`em`,{children:`full`}),` checkout flow in a `,(0,E.jsx)(`strong`,{children:`separate sandbox`}),`: sandbox session ids start with `,(0,E.jsx)(`code`,{className:`inline`,children:`SPP-T-`}),`, the checkout shows a TEST MODE ribbon, test orders never appear in your live Orders list, and sandbox completions send no real emails or webhooks — the webhook payload is recorded in the sandbox for inspection instead.`]}),(0,E.jsxs)(`p`,{children:[`To complete a test checkout on your own, first simulate the incoming payment from the dashboard — in `,(0,E.jsx)(`code`,{className:`inline`,children:`Dashboard → Stores → API Credentials & Test Mode → Simulate payment`}),`, enter the same amount, method and sender number, then open the test checkout and pay the same way. The test checkout then verifies it as normal.`]})]}),i===`hosted`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.hostedTitle`)}),(0,E.jsxs)(`p`,{children:[`The fastest integration: redirect your customer to our checkout page with query parameters, and we redirect them back to your `,(0,E.jsx)(`code`,{className:`inline`,children:`callbackUrl`}),` with a result status when the flow ends.`]}),(0,E.jsx)(w,{code:`GET /checkout?orderId=INV-1001
             &amount=500
             &currency=BDT
             &merchant=My%20Store
             &store=YOUR_STORE_ID     (recommended — pins the session to your store)
             &method=bkash            (optional — preselects a method)
             &name=Customer%20Name    (optional — passed by YOUR site)
             &email=customer@mail.com (optional — passed by YOUR site)
             &callbackUrl=https://mystore.com/payment-result`,className:`codeblock`}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:`Name & email are integration parameters, not checkout form fields.`}),` If your website already knows the customer, pass `,(0,E.jsx)(`code`,{className:`inline`,children:`name`}),` / `,(0,E.jsx)(`code`,{className:`inline`,children:`email`}),` with the redirect and they are used for the receipt and records automatically. The customer is never asked to type them — the checkout only collects payment details (method, sender account and TrxID).`]}),(0,E.jsx)(`h2`,{children:e(`docs.callbackParams`)}),(0,E.jsxs)(`p`,{children:[`On completion we redirect to your `,(0,E.jsx)(`code`,{className:`inline`,children:`callbackUrl`}),` with one of four results:`]}),(0,E.jsx)(w,{code:`SUCCESS    ?status=success&orderId={yourOrderId}&trxId={trxId}&gatewayId={SPP-…}
CANCELLED  ?status=cancelled&orderId={yourOrderId}
REVIEW     ?status=review&orderId={yourOrderId}
EXPIRED    ?status=expired&orderId={yourOrderId}&gatewayId={SPP-…}`,className:`codeblock`}),(0,E.jsx)(`p`,{children:`The return is a browser redirect, not proof of payment — a customer could edit the URL. Always confirm the final status server-side with check-status or the webhook before delivering goods (see Verify Payment).`})]}),i===`create-payment`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.createTitle`)}),(0,E.jsxs)(`p`,{children:[`Create a session server-side, then redirect your customer to the hosted checkout link with the same `,(0,E.jsx)(`code`,{className:`inline`,children:`merchantOrderId`}),` (see Hosted Checkout) — the checkout resumes this exact session. A session stays valid for `,(0,E.jsx)(`strong`,{children:`15 minutes by default`}),` (`,(0,E.jsx)(`code`,{className:`inline`,children:`ttlSeconds: 900`}),` — a store's own payment-window setting changes both numbers); creating a session again with the same `,(0,E.jsx)(`code`,{className:`inline`,children:`merchantOrderId`}),`, amount, currency and store `,(0,E.jsx)(`strong`,{children:`resumes`}),` it — same Gateway Payment ID, and the 15-minute window never extends — instead of minting a duplicate.`]}),(0,E.jsx)(`p`,{children:(0,E.jsx)(`span`,{className:`method-pill`,children:`POST https://api.samirpropayments.online/api/create-payment-session`})}),(0,E.jsx)(w,{code:`Headers
  Content-Type: application/json
  x-api-key: spp_store_…        (or spp_test_… for a sandbox session)
  x-api-secret: sk_live_…       (or sk_test_…)

Body
{
  "merchantOrderId": "ORD-1042",
  "amount": 850,
  "currency": "BDT",
  "callbackUrl": "https://yourshop.com/payment-return",
  "customerName": "Rahim Uddin",          // optional
  "email": "customer@mail.com"            // optional — receipt/records only
}`,className:`codeblock`}),(0,E.jsx)(w,{code:`// 200 OK
{
  "success": true,
  "gatewayPaymentId": "SPP-261011-143022-K7QX2M",
  "expiresAt": 1760196322000,
  "remainingSeconds": 900,
  "ttlSeconds": 900
}

// Re-opening the same order adds  "resumed": true  and the same id.
// With TEST credentials the id starts "SPP-T-" and the response
// also carries  "testMode": true.
// Invalid store credentials → 401 { "success": false, "error": "…" }`,className:`codeblock`}),(0,E.jsxs)(`div`,{className:`callout`,children:[(0,E.jsxs)(`h4`,{children:[(0,E.jsx)(y,{size:17}),` `,e(`docs.noCredentials`)]}),(0,E.jsx)(`p`,{children:`You can also skip sessions entirely and use the plain Hosted Checkout link — opening it creates/resumes the session automatically. Sessions created without credentials are live sessions; test mode always requires a test API key, so a test session is always attributable to a store.`})]}),(0,E.jsx)(`h2`,{children:e(`docs.amountsTaka`)}),(0,E.jsxs)(`p`,{children:[`The `,(0,E.jsx)(`code`,{className:`inline`,children:`amount`}),` field is a plain `,(0,E.jsx)(`strong`,{children:`BDT taka`}),` amount: `,(0,E.jsx)(`code`,{className:`inline`,children:`850`}),` means `,(0,E.jsx)(`strong`,{children:`৳850.00`}),`. Do `,(0,E.jsx)(`strong`,{children:`not`}),` multiply by 100 — SamirProPayments never uses paisa (smallest-unit) amounts anywhere in the API, the checkout link or webhooks. If you are migrating from a gateway whose API takes paisa, divide by 100 when you switch. Amounts must match exactly: verification compares the amount the customer actually paid against this figure, to the taka.`]}),(0,E.jsx)(`h2`,{children:e(`docs.laravel`)}),(0,E.jsx)(`p`,{children:`No package to install: Laravel's built-in HTTP client covers the whole flow. Create the session server-side, then redirect the customer to the hosted checkout. (This is example code for your own app — adjust the store name and URLs to yours.)`}),(0,E.jsx)(w,{code:`<?php // routes/web.php
use Illuminate\\Support\\Facades\\Http;
use Illuminate\\Support\\Facades\\Route;

Route::post('/pay/{order}', function ($orderId) {
    $order = Order::findOrFail($orderId);

    $session = Http::withHeaders([
        'x-api-key'    => config('services.spp.key'),
        'x-api-secret' => config('services.spp.secret'),
    ])->post('https://api.samirpropayments.online/api/create-payment-session', [
        'merchantOrderId' => 'ORD-' . $order->id,
        'amount'          => $order->total,   // taka — 850 means ৳850
        'currency'        => 'BDT',
        'callbackUrl'     => route('payment.return'),
    ])->json();

    // Re-opening the same order safely resumes the same session.
    $checkout = 'https://samirpropayments.online/checkout?' . http_build_query([
        'orderId'     => 'ORD-' . $order->id,
        'amount'      => $order->total,
        'merchant'    => 'Your Store Name',
        'callbackUrl' => route('payment.return'),
    ]);
    return redirect()->away($checkout);
});`,className:`codeblock`}),(0,E.jsxs)(`p`,{children:[`On return, confirm server-side before fulfilling: treat the webhook as a trigger and call `,(0,E.jsx)(`code`,{className:`inline`,children:`check-status`}),` (Verify Payment section) — never trust the browser redirect alone.`]})]}),i===`verify`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.verifyTitle`)}),(0,E.jsx)(`p`,{children:`Two server-side calls confirm a payment. We check the payment your store actually received against the order — sender account, exact amount and the method the customer picked (plus the TrxID when one is provided) — and a payment is never counted twice.`}),(0,E.jsx)(`h2`,{children:e(`docs.checkStatus`)}),(0,E.jsx)(`p`,{children:(0,E.jsx)(`span`,{className:`method-pill`,children:`GET https://api.samirpropayments.online/api/check-status`})}),(0,E.jsx)(w,{code:`GET /api/check-status?gatewayPaymentId=SPP-261011-143022-K7QX2M
                     &orderId=ORD-1042
                     &account=01712345678
                     &amount=850
                     &method=bkash

// Still waiting for a matching payment:
→ 200 { "verified": false }

// Paid in full ("orderId" here is the gateway session id):
→ 200 { "verified": true, "orderId": "SPP-261011-143022-K7QX2M", "totalPaid": 850 }

// Part-paid (the session stays open on the remaining due):
→ 200 { "verified": false, "type": "PARTIAL", "status": "partial",
        "message": "Partial Payment Received",
        "totalAmount": 850, "paidSoFar": 500, "remainingDue": 350,
        "justPaid": { "amount": 500, "method": "bkash", "trxId": "…" },
        "partialPayments": [ … ] }`,className:`codeblock`}),(0,E.jsx)(`h2`,{children:e(`docs.verifyPayment`)}),(0,E.jsx)(`p`,{children:(0,E.jsx)(`span`,{className:`method-pill`,children:`POST https://api.samirpropayments.online/api/verify-payment`})}),(0,E.jsx)(w,{code:`{
  "requiredAmount": 850,
  "userTrxId": "9HX72KD81P",            // optional — omit to auto-match
  "orderId": "ORD-1042",
  "gatewayPaymentId": "SPP-261011-143022-K7QX2M",
  "clientInfo": {
    "whatsapp": "01712345678",
    "senderInfo": "01712345678",
    "paymentMethod": "bKash",
    "merchantName": "Your Store Name",
    "email": "customer@mail.com"
  }
}

→ 200 { "success": true,
        "message": "Payment Verified & Order Completed!",
        "orderId": "ORD-1042", "totalPaid": 850 }`,className:`codeblock`}),(0,E.jsxs)(`div`,{className:`callout`,children:[(0,E.jsxs)(`h4`,{children:[(0,E.jsx)(c,{size:17}),` `,e(`docs.everyResult`)]}),(0,E.jsxs)(`p`,{children:[`Non-success answers carry `,(0,E.jsx)(`code`,{className:`inline`,children:`success: false`}),` and a `,(0,E.jsx)(`code`,{className:`inline`,children:`type`}),`: `,(0,E.jsx)(`code`,{className:`inline`,children:`PARTIAL`}),` (underpaid — `,(0,E.jsx)(`code`,{className:`inline`,children:`paidSoFar`}),` / `,(0,E.jsx)(`code`,{className:`inline`,children:`remainingDue`}),` included, HTTP 200) · `,(0,E.jsx)(`code`,{className:`inline`,children:`METHOD_MISMATCH`}),` (paid by a different method — never consumed, HTTP 200) · `,(0,E.jsx)(`code`,{className:`inline`,children:`INSUFFICIENT`}),` (HTTP 400) · `,(0,E.jsx)(`code`,{className:`inline`,children:`NOT_FOUND`}),` (“Payment Not Received or Details Mismatch”, or “This Payment is already used!”, HTTP 400) · `,(0,E.jsx)(`code`,{className:`inline`,children:`CANCELLED`}),` (HTTP 400) · `,(0,E.jsx)(`code`,{className:`inline`,children:`EXPIRED`}),` (the 15-minute window lapsed, HTTP 400) · `,(0,E.jsx)(`code`,{className:`inline`,children:`VERIFY_LIMIT`}),` (the merchant's free-plan verification quota is used up — auto-verification pauses until they upgrade). check-status reports the same types with `,(0,E.jsx)(`code`,{className:`inline`,children:`verified: false`}),`. Cancelled and expired sessions can never verify or consume a payment.`]})]}),(0,E.jsx)(`h2`,{children:e(`docs.orderStates`)}),(0,E.jsxs)(`p`,{children:[`Every session sits in exactly one of these states. The same names appear in the dashboard, in check-status answers and in the `,(0,E.jsx)(`code`,{className:`inline`,children:`status`}),` parameter appended to your callback URL.`]}),(0,E.jsx)(`div`,{style:{overflowX:`auto`},children:(0,E.jsxs)(`table`,{className:`tbl tbl--tight`,children:[(0,E.jsx)(`thead`,{children:(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`th`,{children:`Status`}),(0,E.jsx)(`th`,{children:`Meaning`}),(0,E.jsx)(`th`,{children:`What you should do`})]})}),(0,E.jsxs)(`tbody`,{children:[(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`initiated`})}),(0,E.jsx)(`td`,{children:`Session created; waiting for a matching payment inside the 15-minute window.`}),(0,E.jsx)(`td`,{children:`Nothing — keep the order unpaid/pending.`})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`completed`})}),(0,E.jsx)(`td`,{children:`Payment verified in full (sender + exact amount + the method the customer picked).`}),(0,E.jsxs)(`td`,{children:[`Fulfil the order. The `,(0,E.jsx)(`code`,{className:`inline`,children:`payment.success`}),` webhook fires for this state only.`]})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`partial`})}),(0,E.jsx)(`td`,{children:`Part of the amount arrived; the session stays open on the remaining due.`}),(0,E.jsxs)(`td`,{children:[`Wait — do not fulfil yet. check-status reports `,(0,E.jsx)(`code`,{className:`inline`,children:`paidSoFar`}),` / `,(0,E.jsx)(`code`,{className:`inline`,children:`remainingDue`}),`.`]})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`review`})}),(0,E.jsxs)(`td`,{children:[(0,E.jsx)(`strong`,{children:`Manual review:`}),` auto-verification could not confirm the payment, so the customer submitted proof (TrxID / screenshot) for a human decision.`]}),(0,E.jsxs)(`td`,{children:[`Keep the order pending until the merchant approves or rejects it in `,(0,E.jsx)(`code`,{className:`inline`,children:`Dashboard → Pending Requests`}),`.`]})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`cancelled`})}),(0,E.jsx)(`td`,{children:`The customer cancelled, or the session was cancelled from the gateway screen. A cancelled session can never verify a payment.`}),(0,E.jsx)(`td`,{children:`Leave the order unpaid; start a fresh checkout if the customer returns.`})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`expired`})}),(0,E.jsx)(`td`,{children:`The 15-minute window lapsed before a matching payment arrived. Expired sessions can never verify.`}),(0,E.jsx)(`td`,{children:`Start a fresh checkout — re-opening the same order id mints a new session.`})]})]})]})})]}),i===`errors`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.errorsTitle`)}),(0,E.jsxs)(`p`,{children:[`Every error answer is JSON and carries a stable `,(0,E.jsx)(`code`,{className:`inline`,children:`code`}),` — match on the code, never on the message text, because messages can change. Each answer also carries a `,(0,E.jsx)(`code`,{className:`inline`,children:`requestId`}),`: quote it when you contact support so we can find your exact request.`]}),(0,E.jsx)(w,{code:`{
  "success": false,
  "code": "UNAUTHORIZED",
  "error": "Invalid API key",
  "requestId": "c08ca2c5-9047-4a76-b1a7-e0b36ec14ff0"
}`,className:`codeblock`}),(0,E.jsx)(`h2`,{children:`Request errors`}),(0,E.jsxs)(`p`,{children:[`These come back with an HTTP error status. The `,(0,E.jsx)(`code`,{className:`inline`,children:`code`}),` never changes for the same failure — build your retry and alerting logic on it.`]}),(0,E.jsx)(`div`,{style:{overflowX:`auto`},children:(0,E.jsxs)(`table`,{className:`tbl tbl--tight`,children:[(0,E.jsx)(`thead`,{children:(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`th`,{children:`HTTP`}),(0,E.jsx)(`th`,{children:`Code`}),(0,E.jsx)(`th`,{children:`Meaning`}),(0,E.jsx)(`th`,{children:`What to do`})]})}),(0,E.jsxs)(`tbody`,{children:[(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:`400`}),(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`INVALID_JSON`})}),(0,E.jsx)(`td`,{children:`The request body is not valid JSON.`}),(0,E.jsxs)(`td`,{children:[`Send valid JSON with `,(0,E.jsx)(`code`,{className:`inline`,children:`Content-Type: application/json`}),`.`]})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:`413`}),(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`PAYLOAD_TOO_LARGE`})}),(0,E.jsx)(`td`,{children:`The request body is too large.`}),(0,E.jsx)(`td`,{children:`Shrink the request and try again.`})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:`401`}),(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`UNAUTHORIZED`})}),(0,E.jsx)(`td`,{children:`Missing, wrong or incomplete store credentials — a bad key, a wrong secret, a live key without its secret, or test mode without a test key.`}),(0,E.jsxs)(`td`,{children:[`Check the key + secret in `,(0,E.jsx)(`code`,{className:`inline`,children:`Dashboard → Stores → API Credentials & Test Mode`}),`. Live keys always need their secret.`]})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:`400`}),(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`AMOUNT_OUT_OF_RANGE`})}),(0,E.jsx)(`td`,{children:`The amount is outside this payment link's limits — the link is flexible-amount and the entered amount is below its minimum or above its maximum.`}),(0,E.jsx)(`td`,{children:`Charge an amount between the link's minimum and maximum.`})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:`404`}),(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`NOT_FOUND`})}),(0,E.jsx)(`td`,{children:`Unknown route, or the requested record (payment link, ticket) does not exist.`}),(0,E.jsx)(`td`,{children:`Check the URL and the id you sent.`})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:`429`}),(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`TOO_MANY_ATTEMPTS`})}),(0,E.jsxs)(`td`,{children:[`Too many requests in a short window — demo sessions or repeated failed SMS-key attempts. The answer carries `,(0,E.jsx)(`code`,{className:`inline`,children:`retryAfterSec`}),` and a `,(0,E.jsx)(`code`,{className:`inline`,children:`Retry-After`}),` header.`]}),(0,E.jsxs)(`td`,{children:[`Wait the `,(0,E.jsx)(`code`,{className:`inline`,children:`retryAfterSec`}),` seconds, then retry once.`]})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:`500`}),(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`INTERNAL_ERROR`})}),(0,E.jsx)(`td`,{children:`Something failed on our side; nothing was written.`}),(0,E.jsxs)(`td`,{children:[`Retry once after a few seconds. If it repeats, contact support with the `,(0,E.jsx)(`code`,{className:`inline`,children:`requestId`}),`.`]})]})]})]})}),(0,E.jsx)(`h2`,{children:`Verification outcomes`}),(0,E.jsxs)(`p`,{children:[`These are `,(0,E.jsx)(`strong`,{children:`not`}),` HTTP errors — they come back with HTTP 200 and a `,(0,E.jsx)(`code`,{className:`inline`,children:`type`}),` instead of a `,(0,E.jsx)(`code`,{className:`inline`,children:`code`}),`. `,(0,E.jsx)(`code`,{className:`inline`,children:`check-status`}),` answers `,(0,E.jsx)(`code`,{className:`inline`,children:`verified: false`}),` + `,(0,E.jsx)(`code`,{className:`inline`,children:`type`}),`; `,(0,E.jsx)(`code`,{className:`inline`,children:`verify-payment`}),` answers `,(0,E.jsx)(`code`,{className:`inline`,children:`success: false`}),` + `,(0,E.jsx)(`code`,{className:`inline`,children:`type`}),`. The `,(0,E.jsx)(`a`,{href:`#verify`,children:`Verify Payment`}),` section explains each one in context.`]}),(0,E.jsx)(`div`,{style:{overflowX:`auto`},children:(0,E.jsxs)(`table`,{className:`tbl tbl--tight`,children:[(0,E.jsx)(`thead`,{children:(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`th`,{children:`Type`}),(0,E.jsx)(`th`,{children:`Meaning`}),(0,E.jsx)(`th`,{children:`What to do`})]})}),(0,E.jsxs)(`tbody`,{children:[(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`PARTIAL`})}),(0,E.jsxs)(`td`,{children:[`Underpaid — part of the amount arrived. The answer includes `,(0,E.jsx)(`code`,{className:`inline`,children:`paidSoFar`}),` / `,(0,E.jsx)(`code`,{className:`inline`,children:`remainingDue`}),`.`]}),(0,E.jsx)(`td`,{children:`Wait — do not fulfil yet. The session stays open on the remaining due.`})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`METHOD_MISMATCH`})}),(0,E.jsx)(`td`,{children:`Paid by a different method than the customer picked. The payment is never consumed.`}),(0,E.jsx)(`td`,{children:`Ask the customer to pay again with the picked method, or match it manually.`})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`INSUFFICIENT`})}),(0,E.jsxs)(`td`,{children:[`Paid less than the full amount (“Didn't Pay Full Amount”). The answer includes `,(0,E.jsx)(`code`,{className:`inline`,children:`totalPaid`}),` / `,(0,E.jsx)(`code`,{className:`inline`,children:`dueAmount`}),`.`]}),(0,E.jsx)(`td`,{children:`Collect the remaining amount — the session stays open on the due.`})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`NOT_FOUND`})}),(0,E.jsx)(`td`,{children:`“Payment Not Received or Details Mismatch”, or “This Payment is already used!”.`}),(0,E.jsx)(`td`,{children:`Check the sender number, amount, method and TrxID, then try again.`})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`CANCELLED`})}),(0,E.jsx)(`td`,{children:`The session or invoice was cancelled.`}),(0,E.jsx)(`td`,{children:`Leave the order unpaid; start a fresh checkout if the customer returns.`})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`EXPIRED`})}),(0,E.jsx)(`td`,{children:`The 15-minute window lapsed before a matching payment arrived.`}),(0,E.jsx)(`td`,{children:`Start a fresh checkout — re-opening the same order id mints a new session.`})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`VERIFY_LIMIT`})}),(0,E.jsx)(`td`,{children:`The merchant's free-plan verification quota is used up — auto-verification pauses.`}),(0,E.jsx)(`td`,{children:`Upgrade the plan, or buy extra verification credits with the wallet balance (Dashboard → Subscription).`})]}),(0,E.jsxs)(`tr`,{children:[(0,E.jsx)(`td`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`SUBSCRIPTION_EXPIRED`})}),(0,E.jsxs)(`td`,{children:[`The merchant's subscription has expired (or access is off), so payments cannot be verified. `,(0,E.jsx)(`code`,{className:`inline`,children:`create-payment-session`}),` answers the same type with HTTP 403 instead.`]}),(0,E.jsx)(`td`,{children:`Renew the subscription from the dashboard, then try again.`})]})]})]})})]}),i===`webhooks`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.webhooksTitle`)}),(0,E.jsx)(`p`,{children:e(`docs.webhooksIntroEvents`)}),(0,E.jsxs)(`p`,{children:[`Webhooks are a `,(0,E.jsx)(`strong`,{children:`paid-plan feature`}),` (Starter, Business and Enterprise). On the free plan no webhook is sent — confirm payments with check-status or the dashboard instead.`]}),(0,E.jsx)(`h2`,{children:e(`docs.webhookEventsT`)}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`payment.success`})}),` — `,e(`docs.webhooksSuccessD`)]}),(0,E.jsx)(w,{code:`{
  "type": "payment.success",
  "data": {
    "orderId": "ORD-1042",
    "gatewayId": "SPP-261011-143022-K7QX2M",
    "amount": 850,
    "currency": "BDT",
    "method": "bkash",
    "trxId": "9HX72KD81P",
    "sender": "01712345678",
    "status": "completed"
  },
  "timestamp": "2026-10-11T08:52:41.000Z"
}`,className:`codeblock`}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`payment.failed`})}),` — `,e(`docs.webhooksFailedD`)]}),(0,E.jsx)(w,{code:`{
  "type": "payment.failed",
  "data": {
    "orderId": "ORD-1042",
    "gatewayId": "SPP-261011-143022-K7QX2M",
    "amount": 850,
    "currency": "BDT",
    "method": "bkash",
    "trxId": "9HX72KD81P",
    "sender": "01712345678",
    "status": "failed",
    "reason": "TrxID could not be matched"
  },
  "timestamp": "2026-10-11T08:52:41.000Z"
}`,className:`codeblock`}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`payment.expired`})}),` — `,e(`docs.webhooksExpiredD`)]}),(0,E.jsx)(w,{code:`{
  "type": "payment.expired",
  "data": {
    "orderId": "ORD-1042",
    "gatewayId": "SPP-261011-143022-K7QX2M",
    "amount": 850,
    "currency": "BDT",
    "method": "bkash",
    "trxId": "9HX72KD81P",
    "sender": "01712345678",
    "status": "expired",
    "reason": "Session expired before verification"
  },
  "timestamp": "2026-10-11T08:52:41.000Z"
}`,className:`codeblock`}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`code`,{className:`inline`,children:`data.orderId`}),` is `,(0,E.jsx)(`em`,{children:`your`}),` order id from the session; `,(0,E.jsx)(`code`,{className:`inline`,children:`data.gatewayId`}),` is the gateway session id (`,(0,E.jsx)(`code`,{className:`inline`,children:`SPP-…`}),`). Each event fires at most once per order.`]}),(0,E.jsx)(`h2`,{children:e(`docs.deliveryRetries`)}),(0,E.jsx)(`p`,{children:e(`docs.webhooksRetriesD`)}),(0,E.jsx)(`h2`,{children:e(`docs.webhookSigning`)}),(0,E.jsx)(`p`,{children:e(`docs.webhookSigningIntro`)}),(0,E.jsx)(w,{code:`X-SPP-Signature: t=1765324800,v1=9f2c4a…`,className:`codeblock`}),(0,E.jsx)(`p`,{children:e(`docs.webhookSigningWhere`)}),(0,E.jsx)(w,{code:`// Node.js (Express) — verify the signature before trusting the payload
const crypto = require('crypto');
function verifySppWebhook(req, secret) {
  const sig = req.headers['x-spp-signature'] || '';
  const m = sig.match(/t=(\\d+),v1=([0-9a-f]+)/);
  if (!m) return false;
  const [, ts, v1] = m;
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false; // older than 5 minutes
  const expected = crypto.createHmac('sha256', secret)
    .update(ts + '.' + req.rawBody) // raw body, exactly as received
    .digest('hex');
  return crypto.timingSafeEqual(Buffer.from(v1), Buffer.from(expected));
}
// Express must keep the raw body: app.use(express.json({
//   verify: (req, _res, buf) => { req.rawBody = buf.toString('utf8'); }
// }));`,className:`codeblock`}),(0,E.jsx)(w,{code:`<?php // PHP — verify the signature before trusting the payload
$sig = $_SERVER['HTTP_X_SPP_SIGNATURE'] ?? '';
$ok = false;
if (preg_match('/t=(\\d+),v1=([0-9a-f]+)/', $sig, $m)) {
  [, $ts, $v1] = $m;
  if (abs(time() - (int)$ts) <= 300) { // older than 5 minutes
    $expected = hash_hmac('sha256', $ts . '.' . file_get_contents('php://input'), $secret);
    $ok = hash_equals($expected, $v1);
  }
}`,className:`codeblock`}),(0,E.jsx)(`p`,{children:e(`docs.webhookSigningNote`)}),(0,E.jsxs)(`div`,{className:`callout warn`,children:[(0,E.jsxs)(`h4`,{children:[(0,E.jsx)(c,{size:17}),` `,e(`docs.verifyBeforeDeliver`)]}),(0,E.jsx)(`p`,{children:`Every webhook is signed (see above) — verify the signature, then treat the webhook as a trigger: confirm the final status with check-status or verify-payment before activating an order. Respond with HTTP 200 quickly; heavy processing should happen in your queue.`})]})]}),i===`paypal-sandbox`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.paypalSandboxTitle`)}),(0,E.jsx)(`p`,{children:e(`docs.paypalSandboxIntro`)}),(0,E.jsx)(`h2`,{children:e(`docs.paypalSandboxBuyerT`)}),(0,E.jsx)(`p`,{children:e(`docs.paypalSandboxBuyerD`)}),(0,E.jsx)(`p`,{children:e(`docs.paypalSandboxTestMoney`)}),(0,E.jsx)(`p`,{children:e(`docs.paypalSandboxSeparate`)}),(0,E.jsx)(`p`,{children:e(`docs.paypalSandboxWhere`)})]}),i===`automations`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.autoTitle`)}),(0,E.jsx)(`p`,{children:e(`docs.autoIntro`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoEventsT`)}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:e(`docs.autoEventsVerifiedT`)}),` — `,e(`docs.autoEventsVerifiedD`)]}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:e(`docs.autoEventsFailedT`)}),` — `,e(`docs.autoEventsFailedD`)]}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:e(`docs.autoEventsExpiredT`)}),` — `,e(`docs.autoEventsExpiredD`)]}),(0,E.jsx)(`h2`,{children:e(`docs.autoDestT`)}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:e(`docs.autoDestEmailT`)}),` — `,e(`docs.autoDestEmailD`)]}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:e(`docs.autoDestTelegramT`)}),` — `,e(`docs.autoDestTelegramD`)]}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:e(`docs.autoDestWebhookT`)}),` — `,e(`docs.autoDestWebhookD`)]}),(0,E.jsx)(`h2`,{children:e(`docs.autoLogsT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoLogsD`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoTroubleT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoTroubleD`)})]}),i===`automations-email`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.autoEmailTitle`)}),(0,E.jsx)(`p`,{children:e(`docs.autoEmailIntro`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoEmailReceiptT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoEmailReceiptD`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoEmailFailedT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoEmailFailedD`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoEmailExpiredT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoEmailExpiredD`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoEmailSmtpT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoEmailSmtpD`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoEmailMasterT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoEmailMasterD`)})]}),i===`automations-telegram`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.autoTelegramTitle`)}),(0,E.jsx)(`p`,{children:e(`docs.autoTelegramIntro`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoTelegramSetupT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoTelegramSetupD`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoTelegramTogglesT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoTelegramTogglesD`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoTelegramPlanT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoTelegramPlanD`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoTelegramTroubleT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoTelegramTroubleD`)})]}),i===`automations-webhooks`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.autoWebhooksTitle`)}),(0,E.jsx)(`p`,{children:e(`docs.autoWebhooksIntro`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoWebhooksSetupT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoWebhooksSetupD`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoWebhooksEventsT`)}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`payment.success`})}),` — `,e(`docs.autoWebhooksSuccessD`)]}),(0,E.jsx)(w,{code:`{
  "type": "payment.success",
  "data": {
    "orderId": "ORD-1042",
    "gatewayId": "SPP-261011-143022-K7QX2M",
    "amount": 850,
    "currency": "BDT",
    "method": "bkash",
    "trxId": "9HX72KD81P",
    "sender": "01712345678",
    "status": "completed"
  },
  "timestamp": "2026-10-11T08:52:41.000Z"
}`,className:`codeblock`}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`payment.failed`})}),` — `,e(`docs.autoWebhooksFailedD`)]}),(0,E.jsx)(w,{code:`{
  "type": "payment.failed",
  "data": {
    "orderId": "ORD-1042",
    "gatewayId": "SPP-261011-143022-K7QX2M",
    "amount": 850,
    "currency": "BDT",
    "method": "bkash",
    "trxId": "9HX72KD81P",
    "sender": "01712345678",
    "status": "failed",
    "reason": "TrxID could not be matched"
  },
  "timestamp": "2026-10-11T08:52:41.000Z"
}`,className:`codeblock`}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:(0,E.jsx)(`code`,{className:`inline`,children:`payment.expired`})}),` — `,e(`docs.autoWebhooksExpiredD`)]}),(0,E.jsx)(w,{code:`{
  "type": "payment.expired",
  "data": {
    "orderId": "ORD-1042",
    "gatewayId": "SPP-261011-143022-K7QX2M",
    "amount": 850,
    "currency": "BDT",
    "method": "bkash",
    "trxId": "9HX72KD81P",
    "sender": "01712345678",
    "status": "expired",
    "reason": "Session expired before verification"
  },
  "timestamp": "2026-10-11T08:52:41.000Z"
}`,className:`codeblock`}),(0,E.jsx)(`h2`,{children:e(`docs.autoWebhooksRetriesT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoWebhooksRetriesD`)}),(0,E.jsx)(`p`,{children:e(`docs.autoWebhooksSandboxD`)}),(0,E.jsxs)(`div`,{className:`callout warn`,children:[(0,E.jsxs)(`h4`,{children:[(0,E.jsx)(c,{size:17}),` `,e(`docs.verifyBeforeDeliver`)]}),(0,E.jsx)(`p`,{children:e(`docs.autoWebhooksVerifyD`)})]})]}),i===`automations-settings`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.autoSettingsTitle`)}),(0,E.jsx)(`p`,{children:e(`docs.autoSettingsIntro`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoSettingsScopeT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoSettingsScopeD`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoSettingsEmailT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoSettingsEmailD`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoSettingsTelegramT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoSettingsTelegramD`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoSettingsSecretsT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoSettingsSecretsD`)}),(0,E.jsx)(`h2`,{children:e(`docs.autoSettingsTestT`)}),(0,E.jsx)(`p`,{children:e(`docs.autoSettingsTestD`)})]}),i===`downloads`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.sdksTitle`)}),(0,E.jsx)(`p`,{children:`Drop-in integrations for the platforms Bangladeshi sellers actually use. Plugins and SDKs are in final packaging — download buttons activate as each package is published. Until then, the Hosted Checkout and the REST API above cover every integration.`}),(0,E.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(300px, 1fr))`,gap:`18px`,marginTop:`22px`},children:S.map(e=>(0,E.jsxs)(`div`,{className:`cardx`,style:{padding:`22px`},children:[(0,E.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`11px`,marginBottom:`10px`},children:[(0,E.jsx)(`span`,{className:`feature-ic`,style:{background:`${e.color}1A`,color:e.color},children:(0,E.jsx)(h,{size:20})}),(0,E.jsxs)(`span`,{children:[(0,E.jsx)(`strong`,{style:{display:`block`,fontSize:`16px`},children:e.name}),(0,E.jsxs)(`span`,{style:{fontSize:`12.5px`,color:`var(--slate-light)`},children:[e.platform,` · `,e.version,` · `,e.size]})]})]}),(0,E.jsx)(`p`,{style:{fontSize:`14px`,color:`var(--slate)`,lineHeight:1.6,marginBottom:`14px`},children:e.desc}),(0,E.jsx)(w,{code:e.snippet,className:`codeblock`,style:{fontSize:`12.5px`,marginBottom:`14px`,whiteSpace:`pre-wrap`,wordBreak:`break-word`}}),(0,E.jsxs)(`a`,{href:`#downloads`,onClick:e=>e.preventDefault(),className:`btnx btnx--ghost btnx--sm`,style:{textDecoration:`none`,opacity:.75},"aria-disabled":`true`,children:[(0,E.jsx)(a,{size:15}),` Coming soon`]})]},e.id))}),(0,E.jsxs)(`div`,{className:`callout`,style:{marginTop:`22px`},children:[(0,E.jsxs)(`h4`,{children:[(0,E.jsx)(y,{size:17}),` `,e(`docs.noPlugin`)]}),(0,E.jsxs)(`p`,{children:[`The hosted checkout works with `,(0,E.jsx)(`em`,{children:`any`}),` website or even a Facebook page — see the Hosted Checkout section. And the REST API above covers every custom integration.`]})]})]}),i===`autobots`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.autobotsTitle`)}),(0,E.jsx)(`p`,{children:e(`docs.autobotsIntro`)}),(0,E.jsxs)(`div`,{className:`callout`,children:[(0,E.jsxs)(`h4`,{children:[(0,E.jsx)(o,{size:17}),` `,e(`docs.autobotsNoteTitle`)]}),(0,E.jsx)(`p`,{children:e(`docs.autobotsNote`)})]}),(0,E.jsx)(`h2`,{children:e(`docs.autobotsStep1T`)}),(0,E.jsx)(`p`,{children:e(`docs.autobotsStep1D`)}),(0,E.jsx)(w,{code:`<script src="https://samirpropayments.online/samirprobots/widget.js" data-key="YOUR_WIDGET_KEY"><\/script>`,className:`codeblock`,style:{fontSize:`12.5px`,marginBottom:`14px`,whiteSpace:`pre-wrap`,wordBreak:`break-word`}}),(0,E.jsx)(`h2`,{children:e(`docs.autobotsStep2T`)}),(0,E.jsx)(`p`,{children:e(`docs.autobotsStep2D`)}),(0,E.jsx)(`h2`,{children:e(`docs.autobotsStep3T`)}),(0,E.jsx)(`p`,{children:e(`docs.autobotsStep3D`)}),(0,E.jsx)(`p`,{style:{marginTop:`18px`},children:(0,E.jsx)(r,{to:`/samirprobots`,style:{color:`var(--pink-dark)`,fontWeight:700},children:e(`docs.autobotsMore`)})})]}),i===`badge`&&(0,E.jsxs)(`div`,{className:`fade-in`,children:[(0,E.jsx)(`h1`,{children:e(`docs.badgeTitle`)}),(0,E.jsxs)(`p`,{children:[`Put the official Samir Pro Payments showcase banner on your own website: the `,(0,E.jsx)(`strong`,{children:`Verified By Samir Pro Payments`}),` pill above a slim banner carrying every payment brand your customers can pay with — the same badge our own stores show in their footer. One self-contained HTML block, pasted once, works on any website: no JavaScript, no API key, nothing to host.`]}),(0,E.jsx)(C,{}),(0,E.jsx)(`h2`,{children:e(`docs.goodToKnow`)}),(0,E.jsxs)(`p`,{children:[`The badge adapts by itself: on wide screens the brands sit in one slim row; on phones the banner stays one slim row and the brands scroll automatically. The pill links to `,(0,E.jsx)(`code`,{className:`inline`,children:`samirpropayments.online`}),`, so a curious customer can confirm your store is verified by us. Showing the badge never changes how payments work — checkout, verification and webhooks are exactly as documented in the sections above.`]})]})]})]})};export{O as default};