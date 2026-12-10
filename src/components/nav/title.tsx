/** Marca no topo da documentação: o mesmo logo e o mesmo nome do menu do site. */
export function NavTitle() {
  return (
    <span className="flex items-center gap-2 font-bold text-[17px] tracking-[-0.01em] text-fd-foreground">
      <img src="/shopeasy.svg" alt="" width={22} height={27} />
      ShopEasy
    </span>
  );
}
