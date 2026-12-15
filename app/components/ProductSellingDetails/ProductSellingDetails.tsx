'use client'

import React, { memo } from 'react';
import './specialsubquestions.scss';

const ProductSellingDetail = () => (
    <div className='special-container'>
        <div className='special-question'>
            <h1> Sell Your Old Devices for Instant Cash & Get Quick Repairs </h1>
            <p>Looking to sell your old phone online and get quick cash? There no better place
                than SellNService, and we stand by that. Say goodbye to the hassle of visiting shops,
                negotiating for the best price, and worrying about your datas safety. SellNService is
                your one-stop solution for selling old phones online, like a wish come true. Yes, you
                read that right!<br /><br />With SellNService seamless user experience, selling your old phone is just a few
                clicks away. Stay in the comfort of your home, and get the best price for your old
                mobile phones without any effort. And no, it’s not a typo – it is a 100% guarantee.
                Welcome to SellNService, India’s largest re-commerce platform.</p><br />

            <h2>Why Sell on SellNService?</h2>
            <p>SellNService offers an easy way to sell your old phones, laptops, and other gadgets
                for instant cash, which you can use to upgrade to newer, better models. Our price
                quotes are generated algorithmically and are among the most accurate in the industry.
                Just provide details about your phone condition, model, age, and warranty period,
                and SellNService will give you the most suitable cash offer.<br /><br />Once you accept the quote, SellNService offers a home pickup service for your mobile
                phones. All you have to do is schedule a pickup at your convenience, and our
                representative will come to collect your device. No need to negotiate, leave the house,
                or waste time – the entire process is quick and easy.</p><br />

            <h2>How SellNService Works</h2>
            <p><i><b>For Selling:</b></i><br />
                Visit the SellNService website or app and select the category of the product you want to sell. If you want to sell a mobile phone, simply choose the brand and model,
                answer a few questions about its condition, and you’ll receive a price quote. If you’re happy with the offer, we’ll arrange a pickup, deliver cash to your door, and
                collect your device. No need to step outside – it is that simple!<br /><br />

                Our technician will come to your home, inspect the device, and hand over the agreed cash amount. It is an entirely hassle-free process, so selling your old phones on
                SellNService could not be more convenient.</p><br />

            <h2>Which Mobile Phone Brands Can Be Sold on SellNService? </h2>
            <p>SellNService offers nearly all major mobile phone brands available in India, as well as popular laptops, tablets, and gaming consoles. We list <br />over 20 mobile phone brands on our platform, and for all devices sold on SellNService, we guarantee:
            </p>
            
                <br /> <ul>
                    <li style={{fontSize:"14px"}}>Best price assurance</li>
                    <li style={{fontSize:"14px"}}>Hassle-free process</li>
                    <li style={{fontSize:"14px"}}>Free home pickup</li>
                    <li style={{fontSize:"14px"}}>Instant cash on pickup</li> </ul><br />
                    <p>
                Privacy is a priority at SellNService. We take all necessary precautions when purchasing used mobile phones, ensuring that all data is wiped from the devices to protect our customers security.

                There’s no need to worry about your mobile phone brand when selling through SellNService. We accept phones from most brands, making the selling process seamless for you. Just choose the phone category, select your smartphone brand, and pick the model
                you want to sell. You can also find your phone brand quickly by following the available quick links.</p>
        </div>
    </div>
);

// Setting a display name for the memoized component
const MemoizedProductSellingDetail = memo(ProductSellingDetail);
MemoizedProductSellingDetail.displayName = 'ProductSellingDetail';

export default MemoizedProductSellingDetail;