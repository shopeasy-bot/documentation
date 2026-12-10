/* eslint-disable @next/next/no-img-element */
/** Home — gateways. */
export function BrandsSection() {
  return (
    <section className="brands" aria-labelledby="brands-title">
      <div className="wrap">
        <p id="brands-title">Receba pelos gateways que você já usa. PIX, cartão e cripto.</p>
        <ul className="chips">
            <li className="chip "><img src="/brand/logos/pix.svg" alt=""/>Pix</li>
            <li className="chip "><img src="/brand/logos/mercadopago.svg" alt=""/>Mercado Pago</li>
            <li className="chip  wm"><img src="/brand/logos/efi.svg" alt="Efí Bank"/></li>
            <li className="chip "><img src="/brand/logos/asaas.png" alt=""/>Asaas</li>
            <li className="chip dark"><img src="/brand/logos/pagseguro.svg" alt=""/>PagSeguro</li>
            <li className="chip "><img src="/brand/logos/stripe.svg" alt=""/>Stripe</li>
            <li className="chip "><img src="/brand/logos/misticpay.png" alt=""/>MisticPay</li>
            <li className="chip "><img src="/brand/logos/pushinpay.png" alt=""/>PushinPay</li>
            <li className="chip "><img src="/brand/logos/purincash.png" alt=""/>PurinCash</li>
            <li className="chip dark wm wm"><img src="/brand/logos/nowpayments.svg" alt="NOWPayments"/></li>
            <li className="chip "><img src="/brand/logos/cryptomus-mark.svg" alt=""/>Cryptomus</li>
            <li className="chip "><img src="/brand/logos/bitcoin.svg" alt=""/>Bitcoin</li>
        </ul>
      </div>
    </section>
  )
}
