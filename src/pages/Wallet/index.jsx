import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { showToast } from "../../components/toast/customToast";
import { WalletModule, RemoteModuleWrapper } from "../../components/remote-modules";



const Wallet = () => {
    const navigate = useNavigate();
    const token = useSelector(state => state.user.token);
    const { type } = useParams();
    const isWithdraw = type?.toLowerCase() == 'withdraw';


    return (
        <div className="rounded border border-gray-300 bg-white mb-3">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-4 pt-3 pb-4">
                <h2 className="text-[22px] font-semibold text-gray-800">
                    {isWithdraw? 'Withdrawal from Wallet' : 'Deposit to Wallet'}
                </h2>
            </div>

            <RemoteModuleWrapper>
                <WalletModule 
                    type={isWithdraw? 'Withdraw' : 'Deposit'}
                    token={token} 
                    handleGoHome={()=>{ navigate('/'); }}
                    handleToastMessage={(toastInfo) => {
                        if(toastInfo?.type && toastInfo?.message) {
                            if(toastInfo?.type == 'success') {
                                toast.success(toastInfo?.message)
                            } else if (toastInfo.type == 'error') {
                                showToast.error(toastInfo?.message)
                            }
                        }
                    }}
                    containerStyle={{width: '100%'}}
                    cssVariableMapping={{
                        '--remote-wallet-bg-primary': '--wallet-bg-primary',
                        '--remote-wallet-bg-primary65': '--wallet-bg-primary',
                        '--remote-wallet-bg-primary90': '--wallet-bg-primary',
                    }}
                />
            </RemoteModuleWrapper>
        </div>
    );
};

export default Wallet;
