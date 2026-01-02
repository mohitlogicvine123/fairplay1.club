import React, { useEffect, useState } from "react";
import { MdClose } from "react-icons/md";

const BonusRulesModal = ({ open, onClose }) => {
  const [isMounted, setIsMounted] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (open) {
      setIsMounted(true);
      setIsClosing(false);
    } else {
      setIsClosing(true);
      const t = setTimeout(() => {
        setIsMounted(false);
      }, 350); // match exit animation
      return () => clearTimeout(t);
    }
  }, [open]);

  if (!isMounted) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-6"
      onClick={handleBackdropClick}
    >
      <div
        className={`bg-white w-[95%] max-w-4xl max-h-[90vh] overflow-y-auto rounded-md shadow-lg
          ${isClosing ? "animate-exit" : "animate-enter"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <h2 className="text-lg font-semibold">Bonus Rules</h2>
          <button
            onClick={onClose}
            className="text-xl text-gray-600 hover:text-black"
          >
            <MdClose />
          </button>
        </div>

        {/* body */}
        <div className="px-4 py-3 text-sm leading-relaxed">
          <pre className="whitespace-pre-wrap font-sans">
{`All new members! We welcome you with a 300% Sports Bonus on your starting journey.

=> Claim your bonus immediately and start your journey two times faster.

=> The welcome bonus shall exclusively apply to each user's first deposit and second deposit and even on every deposit on your account.

=> Minimum deposit amount is 300 INR for every deposit to claim bonus.

=> Register an account and make your first deposit.

First Deposit:

INR 300–5,000      => 300% on 200x True Rolling
INR 5,001–2,00,000 => 50% or 15,000 (whichever is MORE) on 200x True Rolling
INR 2,00,001+      => 1,00,000 on 200x True Rolling

Second Deposit:

INR 300–10,000      => 50% on 200x True Rolling
INR 10,001–4,00,000 => 25% or 5,000 (whichever is MORE) on 200x True Rolling
INR 4,00,001+       => 1,00,000 on 200x True Rolling

On Every Deposit Bonus (min: 1000): 10% on 200x True Rolling up to deposit of 10,00,000.

(On deposit of more than 10,00,000, you will get bonus equivalent to deposit of 10,00,000.)

Referral Bonus:

=> You can also earn from referring someone to play on this website.

=> You can earn 20% of first deposit of your reference, once they redeem at least 1 coupon of 10 coupons of First Deposit Bonus (for example: if you refer someone and they deposit 10,000, you earn 2,000 referral bonus, which can be converted into awaiting bonus after your reference redeems at least 1,000 bonus coupons received on first deposit).

=> 20% of your reference deposit or 50,000, whichever is less, on 200x true rolling (Min deposit: 2,500).

# True Rolling

=> True rolling will be calculated on every bet you place; it is the accumulation of true rolling of all bets.

=> True rolling amount is exposure created on the bet or profit on that exposure, whichever is less.

Example:

If you BACK 10,000 on a runner at rate of 45, your rolling amount will be 4,500.
If you LAY  10,000 on a runner at rate of 35, your rolling amount will be 3,500.

# For Fancy

=> If you BACK 10,000 on any run on even rate, your rolling amount will be 10,000.
=> If you LAY  10,000 on any run on even rate, your rolling amount will be 10,000.
=> If you BACK 10,000 on any run at rate of 90, your rolling amount will be 9,000.
=> If you LAY  10,000 on any run at rate of 110, your rolling amount will be 10,000.
=> If you BACK 10,000 on any run at rate of 120, your rolling amount will be 10,000.
=> If you LAY  10,000 on any run at rate of 60, your rolling amount will be 6,000.

- Maximum rolling amount will be 10,000 per market, or the maximum limit of bet at the time of result for that event, whichever is less
  (every session, bookmaker and match odds are different markets, so you can get benefit of maximum limit on every market).

- Once you complete your required rolling, your awaiting bonus can be converted into bonus chips.
  You can bet your bonus chips to win real balance which can be withdrawn, but you cannot withdraw the bonus chips themselves.

* All bets on Cricket, Football and Tennis will be calculated for bonus (including Match Odds and Bookmaker).
* No minimum odds criteria to calculate bonus.
* No one-side bet criteria in Football, Cricket and Tennis to calculate bonus.

* All bonuses will now be divided into 10 equal coupons.
  Example: if the bonus received is Rs. 10,000, it will be split into (10,000 / 10) = 1,000.
  You will get 10 coupons of 1,000 each. Every coupon is available to redeem after required true rolling for that coupon amount is completed.

* Awaiting bonus will expire in 14 days.

# Conditions

=> A new user of the website will not receive the First Deposit Bonus if the same device (computer, laptop, mobile) is used to make multiple accounts.

=> Bonus promotion cannot be combined with any other promotional offer.

=> Void / cancelled / draw bets are not considered for bonus.

=> These terms and conditions are subject to the general organisational terms and conditions.

=> Management reserves the right to modify, alter, discontinue, cancel, refuse or void this bonus promotion.`}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default BonusRulesModal;
