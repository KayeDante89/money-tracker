class Person < ApplicationRecord
	has_many :spendings, dependent: :destroy
end
