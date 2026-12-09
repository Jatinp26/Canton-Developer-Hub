---
title: Universal Burn & Dedicated Synchronizers What CIP-0129 means for Builders
date: 2026-12-31
kind: Blog
author: DevRel
summary: CIP-0129 just passed and I broke down what it means if you’re building on Canton Network.
cover: /content/images/infographics/cip129.png
---

## Universal Burn & Dedicated Synchronizers 
### What CIP-0129 means for Builders

![CIP-129 explained](../images/infographics/CIP129.png)

Last week the Super Validators approved CIP-0129, Universal Burn. I've spent some time reading & giving thoughts when first presented with the initial vision of this CIP by Shaul & Yiannis, But, What does this actually change for someone building on Canton?

**TL;DR**

* Every production synchronizer on MainNet, not just the Global Synchronizer, will burn Canton Coin for its traffic.  
* Running a dedicated synchronizer becomes permissionless. No Negotiation.  
* Apps and validators earn rewards on dedicated synchronizer traffic too, under the same rules.  
* Volume pricing and commitment discounts for high-throughput workloads come later.

## **Firstly, What is a Dedicated synchronizer?**

Picture the whole internet running through a single server. Every email, every video call, every payment, waiting in one queue. It sounds absurd, but that’s roughly how most blockchains work i.e. one chain, one shared lane, and every app competing for the same space.

Canton doesn’t make you share that lane. Transactions are processed in parallel across as many synchronizers as the network needs, and anyone can run one. Need more capacity? You add a synchronizer instead of waiting in line.

You probably already know one of them, the Global Synchronizer. It’s governed by the Super Validators, it orders and coordinates encrypted transactions, and it’s where Canton Coin lives and is burned. Every other synchronizer you add is a dedicated one, with its own sequencer and mediator, tuned for a specific workload. Your validator can connect to many at once. Your contracts are coordinated on whichever synchronizer you share with your counterparties, and Canton Coin is coordinated by the Global Synchronizer.

Here’s where it got messy. On the Global Synchronizer, you paid by burning CC. Everywhere else, you paid through a separate arrangement for each synchronizer. Same network, different bills. CIP-0129 fixes that, i.e. there’s now one way to pay the network, whichever synchronizer your transactions run on, burn CC to pay the traffic.

You may have heard these called "private synchronizers" or "subnets". We're moving away from both names, because they suggest a separate blockchain. **It isn't one**.

## **The Problem: One network, Two economies**

Technically, Canton MainNet has always been one network. Economically, it's been two with what has been BEFORE this CIP.

On the Global Synchronizer, traffic burns CC, and the apps and validators generating that traffic earn rewards for it. On dedicated synchronizers, traffic burned nothing. It was paid for through commercial license fees, which left the network's economy in a way and the builders running there weren't able to take part in the reward pools. That split made less and less sense as we open-source the network.

## **What CIP-0129 Actually approves**

Five things, and these are the parts you can plan around today.

**1\. One experience, whichever synchronizer you use.** For me this is the biggest one. CIP-0129 lets you separate two decisions that used to be tangled together, the business decision of what you want to build, and the infrastructure decision of which synchronizer should process each transaction. You pay the network the same way either way, so you can design your app first and pick the infrastructure on its merits.

**2\. Universal burn.** Every synchronizer running production workloads on MainNet burns CC for its traffic, at the same list price as the Global Synchronizer.

**3\. Permissionless dedicated synchronizers.** Anyone can deploy one and connect validators to it. No bilateral pricing conversation. Traffic is paid for on-chain, the same way it is on the Global Synchronizer.

**4\. Rewards.** Apps and validators earn rewards on all their traffic, including on dedicated synchronizers, under the same rules. If you've been running a high-volume app on your own synchronizer, you're now part of the same reward pools as everyone else.

**5\. Operator traffic reporting.** The Super Validators can't see inside synchronizers they don't operate. So each dedicated synchronizer's operator publishes aggregate traffic reports on the Global Synchronizer, attributed per party.

At launch, those reports rely on the operator being honest. I like that the CIP is upfront about this. A bad report can misdirect rewards between participants on that synchronizer, but it can't earn rewards on more traffic than was actually paid for, because rewards are weighted by the CC actually burned. Stronger enforcement is left to a future CIP.

## **What doesn't change**

Just as important for builders, here's what stays exactly as it is:

* The Global Synchronizer's price and mechanics.  
* The reward split between Super Validators, validators, apps and the Dev Fund.  
* Paymasters can still offer your users a fixed fiat price, so they never have to touch CC.  
* Test and development environments don't burn real CC. Your DevNet and TestNet work is unaffected.  
* You can still run everything in-house. Production traffic there burns CC like any other.

That last point surprised a few people. Why should a deployment that only serves one organization burn? The CIP's answer is that a fully in-house deployment is one admin command away from the rest of MainNet. A bank can start with tokenized deposits entirely internal, then connect to other apps later with the same assets and no migration. That optionality is the whole point of being on MainNet, and it's hard to exempt fairly.

## **What's Coming Next, and when**

CIP sets up a framework, borrowed from how cloud providers price high-volume customers. These apply to dedicated synchronizers only:

* **Volume pricing.** The price per MB drops as sustained throughput rises, on one published curve for all dedicated synchronizers.  
* **Commitment discount.** Commit to a throughput level for a year or more, back it with CC collateral, and that volume gets cheaper.  
* **Collateral discount.** Post more collateral, get a bigger discount, up to a cap.  
* **Loyalty discount.** A further discount for each year the commitment stays in place.

Committing is optional, self-serve and on-chain. You don't negotiate with a Middle Man, The Foundation, the Super Validators or anyone else. Every number becomes an on-chain governance parameter that the Super Validators can change with a 2/3 vote.

The rollout, with dates the authors describe as ambitious estimates, not deadlines:

* **Phase 1, around Q1 2027\.** Universal burn goes live. Until the curve is approved, a dedicated synchronizer operator can ask the Super Validators for a discount, decided case by case by vote.  
* **Phase 2, around Q3 2027\.** Volume pricing and commitment discounts go live through the second CIP, replacing the interim discounts.

Existing dedicated synchronizers move from license fees to burn as those fees phase out, with Digital Asset handling the transition with each customer.

## **What this means if you're building**

If I were starting an app on Canton today, this is how I'd think about it:

1. **Start on the Global Synchronizer.** For most apps it's the right default: simplest to operate, fastest to market, maximum interoperability with other apps and wallets. Pricing never penalizes you for staying or for leaving.  
2. **Move to a dedicated synchronizer for scale or control, not to dodge fees.** High volume between a known set of participants, guaranteed performance, or regulatory requirements about where data runs are the good reasons. From 2027, production traffic there burns too.  
3. **Budget for traffic in production either way.** If you're planning a dedicated synchronizer launch in 2027, model it at list price first. Treat interim or Phase 2 discounts as upside until they're confirmed.  
4. **Decide who pays.** Your users can pay, your app can sponsor fees for them, or a paymaster can give them a fixed fiat price. This is a product decision, so make it early.  
5. **If you operate a dedicated synchronizer, plan for reporting.** Rewards on your synchronizer flow from the per-party traffic reports you publish, and you'll still need a persistent connection to the Global Synchronizer.  
6. **Keep building on DevNet and TestNet as usual.** Test environments don't burn real CC.

## **Why I think this is good for the ecosystem**

I'll be honest about my bias: I work at the Canton Foundation. But reading this as someone who spends most days helping builders, here's why I think it's a genuinely good change.

**One network, one economy.** Value that used to leave the ecosystem as license fees now stays on the network as burn. Every production transaction, wherever it runs, pays into the same system that rewards the people generating it.

**Builders get paid wherever they build.** If you're running a serious workload on your own synchronizer, you're no longer outside the reward pools. You earn under the same rules as everyone on the Global Synchronizer.

**No gatekeeper.** Running a dedicated synchronizer doesn't depend on a license or a deal. It's permissionless, and once Phase 2 lands, so is committed pricing. For a network that wants to be open infrastructure, that matters.

**High-volume use cases become viable.** Payments and trading are exactly the workloads institutions want to bring on-chain. Volume pricing gives them a path onto Canton instead of a reason to go elsewhere.

**Growth adds capacity instead of competing for it.** When a workload outgrows the shared lanes, it brings its own lane, and that lane is still part of the same highway. The network scales by adding synchronizers, not by everyone fighting over one.

There are still open questions, and the second CIP is where the real numbers get debated. But the direction is right: one Mainnet, open to anyone, where building more means everyone benefits more.

If you're planning a dedicated synchronizer or have questions about how this affects your app, I'd love to hear from you. Come find us on the forum, or reply here.

**Read more**

* [CIP-0129: Universal Burn and Synchronizer](https://github.com/canton-foundation/cips/blob/main/cip-0129/cip-0129.md)  
* [Dedicated Synchronizers Docs](https://docs.canton.network/global-synchronizer/extension-synchronizers/dedicated-synchronizers)