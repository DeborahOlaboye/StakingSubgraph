import { BigInt } from "@graphprotocol/graph-ts";
import {
  RewardsClaimed as RewardsClaimedEvent,
  Staked as StakedEvent,
  Withdrawn as WithdrawnEvent
} from "../generated/StakingContract/StakingContract";
import { RewardsClaimed, Staked, Withdrawn } from "../generated/schema";
import {
  createTransaction,
  loadOrCreateUser
} from "../src/utils";

export function handleStaked(event: StakedEvent): void {
  const tx = createTransaction(event);
  
  let user = loadOrCreateUser(event.params.user);
  user.stakedAmount = user.stakedAmount.plus(event.params.amount);
  user.save();

  const staked = new Staked(event.transaction.hash.concatI32(event.logIndex.toI32()));
  staked.user = event.params.user;
  staked.amount = event.params.amount;
  staked.transaction = tx.id;
  staked.blockNumber = event.block.number;
  staked.blockTimestamp = event.block.timestamp;

  staked.save();
}

export function handleWithdrawn(event: WithdrawnEvent): void {
  const tx = createTransaction(event);
  
  let user = loadOrCreateUser(event.params.user);
  user.stakedAmount = user.stakedAmount.minus(event.params.amount);
  user.save();

  const withdrawn = new Withdrawn(event.transaction.hash.concatI32(event.logIndex.toI32()));
  withdrawn.user = event.params.user;
  withdrawn.amount = event.params.amount;
  withdrawn.transaction = tx.id;
  withdrawn.blockNumber = event.block.number;
  withdrawn.blockTimestamp = event.block.timestamp;

  withdrawn.save();
}

export function handleRewardsClaimed(event: RewardsClaimedEvent): void {
  const tx = createTransaction(event);
  
  let user = loadOrCreateUser(event.params.user);
  user.totalRewardsClaimed = user.totalRewardsClaimed.plus(event.params.amount);
  user.save();

  const rewardsClaimed = new RewardsClaimed(event.transaction.hash.concatI32(event.logIndex.toI32()));
  rewardsClaimed.user = event.params.user;
  rewardsClaimed.amount = event.params.amount;
  rewardsClaimed.transaction = tx.id;
  rewardsClaimed.blockNumber = event.block.number;
  rewardsClaimed.blockTimestamp = event.block.timestamp;

  rewardsClaimed.save();
}
