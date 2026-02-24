import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

actor {
  type Message = {
    name : Text;
    email : Text;
    content : Text;
    timestamp : Int;
  };

  module Message {
    public func compareByTimestamp(a : Message, b : Message) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  let messages = Map.empty<Text, Message>();

  public shared ({ caller }) func sendMessage(name : Text, email : Text, content : Text) : async () {
    let timestamp = getCurrentTime();
    let message : Message = { name; email; content; timestamp };
    messages.add(timestamp.toText(), message);
  };

  public query ({ caller }) func getAllMessages() : async [Message] {
    messages.values().toArray().sort(Message.compareByTimestamp);
  };

  public query ({ caller }) func getMessageByTimestampKey(timestampKey : Text) : async Message {
    switch (messages.get(timestampKey)) {
      case (null) { Runtime.trap("Message not found") };
      case (?message) { message };
    };
  };

  func getCurrentTime() : Int {
    0;
  };
};
