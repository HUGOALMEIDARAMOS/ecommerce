import { Product } from "../models/product";
import { patchState, signalMethod, signalStore, withComputed, withMethods, withState } from "@ngrx/signals";
import { listProduct } from '../models/constants';
import { computed, inject } from "@angular/core";
import { produce } from "immer"
import { Toaster } from "../services/toaster";
import { CartItem } from "../models/cart";
import { MatDialog } from "@angular/material/dialog";
import { SignInDialog } from "../components/sign-in-dialog/sign-in-dialog";
import { SignInParams, SingUpParams, User } from '../models/user';
import { Router } from "@angular/router";
import { Order } from "../models/order";
import { withStorageSync } from '@angular-architects/ngrx-toolkit';
import { AddReviewParms, UserReview } from "../models/user-review";

//Crie um repositório de sinais para o aplicativo de comércio eletrônico.
export type EcommerceState = {
    products: Product[]; //produtos
    category: string;
    wishlistItems: Product[]; //lista de desejos
    cartItems: CartItem[]; //itens do carrinho
    user: User | undefined; //usuário autenticado
    loading: boolean;
    selectedProductId: string | undefined;
    writeReview: boolean;

};


// Inicialize o estado do comércio eletrônico com a lista de produtos e a categoria padrão.
export const initialEcommerceState = signalStore(
    //Faz com que no estado seja global
    {
        providedIn: 'root'
    },
    //Estado inicial
    withState({
        products: listProduct,
        category: 'all',
        wishlistItems: [],
        cartItems: [],
        user: undefined,
        loading: false,
        selectedProductId: undefined,
        writeReview: false
    } as EcommerceState),
    //salva em localstore automatico
    withStorageSync({key: 'modern-store', select: ({wishlistItems, cartItems, user}) => ({wishlistItems, cartItems, user})}),
    // Calcule os produtos e categorias filtrados com base no estado atual.
    withComputed(({ category, products, wishlistItems, cartItems, selectedProductId }) => ({
        filteredProducts: computed(() => {
            if (category() === 'all') return products();
            return products().filter(product => product.category === category().toLocaleLowerCase());
        }),
        wishlistCount: computed(() => wishlistItems().length),
        cartCount: computed(() => cartItems().reduce((total, item) => total + item.quantity, 0)),
        SelectedProduct: computed(() => products().find(p => p.id === selectedProductId()))
    })),
    //Criação dos metodos
    withMethods((store, toaster = inject(Toaster), matDialog = inject(MatDialog), router = inject(Router)) => ({
        //mudar a categoria
        setCategory: signalMethod<string>((category: string) => {
            patchState(store, { category })
        }),
        //definir o ID do produto selecionado
        setproductId: signalMethod<string | undefined>((productId: string | undefined) => {
            patchState(store, { selectedProductId: productId })
        }),

        //adicionar alista de desejos
        addToWishlist: (product: Product) => {
            //aqui temos que ter cuidado na criação de objetos mutaveis e imutaveis, mutaveis é quando alteramos o proprio objeto, 
            //imuitavel é quando fazemos uma copia do objeto, atualizamos ele e propagamos o novo objeto
            //vamos usar abibiloteca immer para isso
            const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
                if (!draft.find(item => item.id === product.id)) {
                    draft.push(product);
                }
            })
            patchState(store, { wishlistItems: updatedWishlistItems })
            toaster.success('Product added to wishlist')
        },

        //remover o produto dos favoritos
        removeFromWishlist: (product: Product) => {
            patchState(store, { wishlistItems: store.wishlistItems().filter((p) => p.id !== product.id) });
            toaster.success('Product removed from wishlist')
        },

        clearWishlist: () => {
            patchState(store, { wishlistItems: [] });
            toaster.success('Wishlist cleared')
        },

        addToCart: (product: Product, quantity = 1) => {
            const existingItemIndex = store.cartItems().findIndex(item => item.product.id === product.id);
            const updateCartItem = produce(store.cartItems(), (draft) => {
                if (existingItemIndex !== -1) {
                    draft[existingItemIndex].quantity += quantity;
                    return;
                }
                draft.push({ product, quantity });
            })
            patchState(store, { cartItems: updateCartItem });
            toaster.success(existingItemIndex !== -1 ? 'Product added again' : 'Product added to the cart');
        },

        setItemQuantity(params: { productId: string, quantity: number }) {
            const index = store.cartItems().findIndex(item => item.product.id === params.productId);
            const updated = produce(store.cartItems(), (draft) => {
                draft[index].quantity = params.quantity;
            });
            patchState(store, { cartItems: updated });
        },

        addAllWishlistToCart: () => {
            const updatedCartItems = produce(store.cartItems(), (draft) => {
                store.wishlistItems().forEach(p => {
                    if (!draft.find(item => item.product.id === p.id)) {
                        draft.push({ product: p, quantity: 1 });
                    }
                })
            })
            patchState(store, { cartItems: updatedCartItems, wishlistItems: [] });
        },

        moveToWishlist: (product: Product) => {
            const updatedcartItems = store.cartItems().filter((item) => item.product.id !== product.id);
            const updateWishlistItems = produce(store.wishlistItems(), (draft) => {
                if (!draft.find(item => item.id === product.id)) {
                    draft.push(product);
                }
            })
            patchState(store, { cartItems: updatedcartItems, wishlistItems: updateWishlistItems });
        },

        removeFromcart: (product: Product) => {
            patchState(store, { cartItems: store.cartItems().filter((item) => item.product.id !== product.id) });
            toaster.success('Product removed from cart')
        },
        proceedToCheckout: () => {
            if (!store.user()) {
                matDialog.open(SignInDialog, {
                    disableClose: true,
                    data: {
                        checkout: true
                    }
                });
                return;
            }
             router.navigate(['/checkout']);
        },
        placeOrder: async () => {
            patchState(store, {loading: true});
            const user = store.user();
            if(!user){
                toaster.error('Please login before placing order')
                 patchState(store, {loading: false});
                return;
            }

            const order: Order = {
                id : crypto.randomUUID(),
                userId: user.id || '',
                total: Math.round(store.cartItems().reduce((acc, item) => acc + item.quantity * item.product.price, 0)),
                items: store.cartItems(),
                paymentStatus: 'success'
            }

            await new Promise((resolve) => setTimeout(resolve, 1000))
            patchState(store, {loading: false, cartItems: []});
            router.navigate(['order-success'])
        },
        signIn: ({ email, password, checkout, dialogId }: SignInParams) => {
            //Aqui você faria a chamada para o backend para autenticar o usuário
            patchState(store,
                {
                    user: {
                        id: '1',
                        name: 'John Doe',
                        email,
                        imageUrl: 'https://randomuser.me/api/portraits/men/1.jpg'
                    }
                });

            matDialog.getDialogById(dialogId)?.close();

            if (checkout) {
                router.navigate(['/checkout']);
            }
        },

        signUp: ({ email, password, name, checkout, dialogId }: SingUpParams) => {
            //Aqui você faria a chamada para o backend para autenticar o usuário
            patchState(store,
                {
                    user: {
                        id: '1',
                        name: 'John Doe',
                        email,
                        imageUrl: 'https://randomuser.me/api/portraits/men/1.jpg'
                    }
                });

            matDialog.getDialogById(dialogId)?.close();

            if (checkout) {
                router.navigate(['/checkout']);
            }
        },
        
        signOut: () => {
            patchState(store, { user: undefined });
        },

        showWriteReview: () => {
            patchState(store, {writeReview: true})
        },

         hideWriteReview: () => {
            patchState(store, {writeReview: false})
        },

        addReview: async ({title, comment, rating}: AddReviewParms) => {
           patchState(store, {loading: true});
           const product = store.products().find((p) => p.id === store.selectedProductId())
           if(!product){
            toaster.error('Product not found');
            patchState(store, {loading: false})
            return;
           }

           const review: UserReview = {
            id: crypto.randomUUID(),
            title,
            comment,
            rating,
            productId: product.id,
            userName: store.user()?.name || '',
            userImageUrl: store.user()?.imageUrl || '',
            reviewDate: new Date(),
           }

           const updatedproducts = produce(store.products(), (draft) => {
            const index = draft.findIndex((p) => p.id === product.id);
            draft[index].reviews.push(review)
            draft[index].rating = Math.round(
                (draft[index].reviews.reduce((acc,r) => acc + r.rating, 0) / draft[index].reviews.length) * 10 ) / 10;
           });

           await new Promise((resolve) => setTimeout(resolve, 1000));
           patchState(store, {loading: false, products: updatedproducts, writeReview: false})
           toaster.success('Review added successfully')
        }
    }))
);





//https://medium.com/@vetriselvan_11/angular-21-monorepo-micro-frontends-with-native-federation-0d9db7d30fbb
//percistir os dados no localstorage => https://ngrx-toolkit.angulararchitects.io/docs/with-storage-sync
