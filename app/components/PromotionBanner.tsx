import "./PromotionBanner.css";

const promotionWhatsappUrl = `https://wa.me/5511936196324?text=${encodeURIComponent(
  "Olá, Amanda! Sou novo(a) cliente e gostaria de agendar a promoção de 2 sessões de massagem por R$ 239,00.",
)}`;

export default function PromotionBanner() {
  return (
    <aside className="promotion-banner" id="promocao" aria-label="Promoção para novos clientes">
      <div className="shell promotion-layout">
        <div className="promotion-copy">
          <p className="promotion-label">Exclusivo para novos clientes</p>
          <p className="promotion-headline">
            Seu primeiro cuidado merece <em>um segundo momento.</em>
          </p>
          <p className="promotion-intro">Conheça a experiência da massoterapia com uma condição especial.</p>
          <div className="promotion-offer">
            <p className="promotion-sessions">2 sessões de massagem</p>
            <div className="promotion-price-line">
              <div className="promotion-prices">
                <span className="promotion-original">De <del>R$ 287,00</del></span>
                <strong className="promotion-price"><span>por</span> R$ 239,00</strong>
              </div>
              <span className="promotion-saving">Economize R$ 48,00 <small>(aprox. 17%)</small></span>
            </div>
          </div>
          <ul className="promotion-terms" aria-label="Condições da promoção">
            <li>Pagamento antecipado</li>
            <li>Sessões válidas até <time dateTime="2027-01-31">31/01/2027</time></li>
          </ul>
          <a className="button promotion-cta" href={promotionWhatsappUrl} target="_blank" rel="noopener noreferrer">
            <img src="/assets/whatsapp-icon.svg" width="22" height="22" alt="" />
            Agendar promoção no WhatsApp
          </a>
        </div>
        <a className="promotion-art" href="/assets/promocao-novos-clientes.webp" target="_blank" rel="noopener noreferrer" aria-label="Ampliar a arte da promoção de duas sessões por R$ 239,00">
          <img
            src="/assets/promocao-novos-clientes.webp"
            width="900"
            height="1125"
            alt="Arte promocional da Amanda Bergamasco: duas sessões de massagem de R$ 287,00 por R$ 239,00 para novos clientes, com pagamento antecipado e sessões válidas até 31/01/2027."
            fetchPriority="high"
            decoding="async"
          />
          <span>Toque para ampliar</span>
        </a>
      </div>
    </aside>
  );
}
