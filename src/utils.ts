import { Address, BigInt, ethereum } from "@graphprotocol/graph-ts";
import { Transaction, User } from "../generated/schema";

export function createTransaction(event: ethereum.Event): Transaction {
  let transaction = Transaction.load(event.transaction.hash);
  if (transaction == null) {
    transaction = new Transaction(event.transaction.hash);
    transaction.blockNumber = event.block.number;
    transaction.blockTimestamp = event.block.timestamp;
    transaction.save();
  }
  return transaction;
}

export function loadOrCreateUser(address: Address): User {
  let user = User.load(address);
  if (user == null) {
    user = new User(address);
    user.stakedAmount = BigInt.fromI32(0);
    user.totalRewardsClaimed = BigInt.fromI32(0);
    user.save();
  }
  return user;
}
