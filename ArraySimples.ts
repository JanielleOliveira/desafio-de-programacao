export class ArraySimples<T> {
  private dados: T[];

  constructor(dados: T[]) {
    this.dados = dados;
  }

  public removeDuplicados(): T[] {
    return Array.from(new Set(this.dados));
  }
}
